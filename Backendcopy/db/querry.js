const SyncRecording = require('./schemas/syncRecordingSchema');
const User =  require('./schemas/userSchema');
// ─── USERS ────────────────────────────────────────────────────────────────────

async function createUser(email, name, authProvider, providerUserId) {
  try {

    const result = await User.create({
      email,
      name,
      authProvider,
      providerUserId

    });

    return result;
  } catch (err) {
    throw err;
  }
}

async function getUserById(id) {
  try {
    // ✅ Returns plan + active_plan status for login response
    const result = await db.query(`
      SELECT
        u.*,
        CASE
          WHEN u.plan = 'paid' AND (u.plan_expires_at IS NULL OR u.plan_expires_at > NOW())
          THEN 'paid'
          ELSE 'free'
        END AS active_plan,
        o.id          AS last_order_id,
        o.amount      AS last_order_amount,
        o.created_at  AS last_order_date,
        o.payment_ref AS last_payment_ref
      FROM users u
      LEFT JOIN orders o
        ON o.user_id = u.id
        AND o.status = 'completed'
        AND o.created_at = (
          SELECT MAX(created_at) FROM orders
          WHERE user_id = u.id AND status = 'completed'
        )
      WHERE u.id = $1
    `, [id]);

    return result.rows[0];
  } catch (err) {
    throw err;
  }
}

// ─── ORDERS ───────────────────────────────────────────────────────────────────

async function getOrder(userId) {
  try {
    const result = await db.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', // ✅ was 'created_by' — column is 'user_id'
      [userId]
    );
    return result.rows;
  } catch (err) {
    throw err;
  }
}

async function createOrder({ user_id, amount, currency, payment_provider, payment_ref, plan_duration_days }) {
  try {
    const { rows } = await db.query(` -- ✅ was pool.query — should be db.query
      INSERT INTO orders (user_id, amount, currency, payment_provider, payment_ref, plan_duration_days, status)
      VALUES ($1, $2, $3, $4, $5, $6, 'pending')
      RETURNING *
    `, [user_id, amount, currency, payment_provider, payment_ref, plan_duration_days]);

    return rows[0];
  } catch (err) {
    throw err;
  }
}

async function completeOrder(payment_ref) {
  try {
    await db.query('BEGIN'); // ✅ was pool.query

    const { rows } = await db.query(`
      UPDATE orders
      SET status = 'completed', updated_at = NOW()
      WHERE payment_ref = $1
      RETURNING user_id, plan_duration_days
    `, [payment_ref]);

    if (!rows.length) throw new Error(`Order not found for ref: ${payment_ref}`);

    const { user_id, plan_duration_days } = rows[0];

    await db.query(`
      UPDATE users
      SET
        plan = 'paid',
        plan_expires_at = CASE
          WHEN plan_expires_at IS NULL OR plan_expires_at < NOW()
          THEN NOW() + ($1 || ' days')::INTERVAL
          ELSE plan_expires_at + ($1 || ' days')::INTERVAL
        END,
        updated_at = NOW()
      WHERE id = $2
    `, [plan_duration_days, user_id]);

    await db.query('COMMIT');
    console.log(`✅ Order completed and user ${user_id} upgraded`);

  } catch (err) {
    await db.query('ROLLBACK');
    console.error('❌ Failed to complete order:', err.message);
    throw err;
  }
}

// ─── SYNCED RECORDINGS ────────────────────────────────────────────────────────

async function getSyncedRecordingIds(provider) {
  try { 
   const res = await SyncRecording.find({ storageProvider: provider }).select('zoomFileId');
    return new Set(res.map(recording => recording.zoomFileId));
  } catch (error) {
    console.error('Error getting synced recordings:', error.message);
    return new Set();
  }
}


async function markRecordingAsSynced({ recording, provider, userId, driveFileId, driveWebLink }) {
  try {
  
   await SyncRecording.create({ 
      createdBy: userId,
      storageProvider: provider,
      zoomFileId: recording.id,
      zoomFileName: recording.file_name,
      zoomFileType: recording.file_type,
      recordingDate: recording.start_time,
      driveFileId: driveFileId,
      driveWebLink: driveWebLink
    });

  } catch (error) {
    console.error('Error marking recording as synced:', error.message);
    throw error;
  }
}

async function logsync(syncData, provider, userId) {
  try {
    await db.query(`
      INSERT INTO sync_logs
        (created_by, storage_provider, sync_started_at, sync_completed_at,
         new_recordings_count, duplicates_skipped_count, status, error_message)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `, [
      userId,
      provider,
      syncData.started,
      syncData.completed,
      syncData.newCount,
      syncData.duplicateCount,
      syncData.status,
      syncData.errors
    ]);
  } catch (error) {
    console.error('Error logging sync:', error.message);
  }
}

module.exports = {
  createUser,
  getUserById,
  getOrder,
  createOrder,
  completeOrder,       // ✅ was missing from exports
  getSyncedRecordingIds,
  markRecordingAsSynced,
  logsync
};