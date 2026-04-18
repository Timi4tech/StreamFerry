const express = require('express');
const dotenv = require('dotenv');
const redisClient = require('../worker/redis');
dotenv.config();

const { ensureFreshAccessToken } = require('../middleware/googleDrive/googleOAuth');
const { oAuth2Client } = require('../middleware/googleDrive/googleOAuth');
//const { ensureZoomAccessToken } = require('../middleware/zoom/zoomAuth');
const route =  express.Router()
const {syncRecordings} = require('../syncRecordings')
route.post('/googleDriveSyncRecordings',async(req,res)=>{
  try{
   const  { selectedZoomRecordings, googleDriveFolder} = req.body
   const userId = req.session.user.id
   const result = await syncRecordings({selectedZoomRecordings,googleDriveFolder,userId})
    res.json({status:result.status})
  }catch(error){
    res.status(500).json({error:error.message})
  }


})
// connect google drive
route.get('/connectogoogledrive', async (req, res) => {
  try {
     const token = await ensureFreshAccessToken()
    return res.json({
      accessToken: token, status: "success"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



route.get('/authgoogle', (req, res) => {
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: 'offline',     // gives refresh_token
    prompt: 'consent',          // forces refresh_token on first auth
    scope: [
      'https://www.googleapis.com/auth/drive',
    ],
  });
  res.redirect(authUrl);
}
)


route.get('/oauth2callback', async (req, res) => {
 try{ const  code  = req.query.code

const { tokens } = await oAuth2Client.getToken(code);
oAuth2Client.setCredentials(tokens);


const accessToken= tokens.access_token;
const userId = req.session.user.id
await redisClient.set(`googledrive:accessToken:${userId}`,accessToken,{EX:60*60})

const url = `${process.env.FRONTEND_URL}/dashboard?googledriveauthsuccess=true`;
res.redirect(url);
}catch (error) {
  res.status(500).json({ error: error.message });
} 
})

module.exports = route