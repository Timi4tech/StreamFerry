const options = {
    sdk: "8.0",
    entry: {
        oneDrive: {}
    },
    // Applications must pass this empty `authentication` option in order to obtain details item data
    // from the picker, or when embedding the picker in an iframe.
    authentication: {},
    messaging: {
        origin: "http://localhost:3000",
        channelId: channelId
    },

    typesAndSources:{
        mode: "folders",
        pivotes:{
            ondrive: true,
            recent: true
        }

    }
}

let win  = null;
let port = null;

async function launchPicker(e) {
 e.preventDefault( )
    const win = window.open("", "Picker", "width=1080,height=680");
const authToken = await getToken({
    resource: baseUrl,
    command: "authenticate",
    type: "SharePoint",
});
}

const queryString = new URLSearchParams({
   filePicker: JSON.stringify(options)   
  // locale: 'en-us'
});

const url = Combine(baseUrl + `/_layouts/15/FilePicker.aspx?${queryString}`);

const form = win.document.createElement("form");
form.setAttribute("action", url);
form.setAttribute("method", "POST");

const tokenInput = win.document.createElement("input");
tokenInput.setAttribute("type", "hidden");
tokenInput.setAttribute("name", "access_token");
tokenInput.setAttribute("value", accessToken);
form.appendChild(tokenInput);
win.document.body.append(form);
form.submit();

window.eventListener("message", (event) => {
if (event.source && event.source === win) {
        const message = event.data;
        if (message.type === "initialize" && message.channelId === options.messaging.channelId) {
            // grab the port from the event
            port = event.ports[0];

            // add an event listener to the port (example implementation is in the next section)
            port.addEventListener("message", messageListener);

            // start ("open") the port
            port.start();

            // tell the picker to activate
            port.postMessage({
                type: "activate",
            });
        }

}})


async function messageListener(message) {
    const command = message.data.data;
    switch (message.data.type) {

        case "notification":
            console.log("Received notification:", message.data);
            break;

        case "command":
            port.postMessage({
                type: "acknowledge",
                id: message.data.id,
            });

            

            switch (command.command) {
                
                case "authenticate":
                    const token = await getToken({command});
                    
                        
                        if(typeof token !== "undefined" && token !== null){
                        port.postMessage({
                            type: "result",
                            id: message.data.id,
                            data: {
                                result: "token",
                                token: token,
                            }
                    
                        })} else {
                            throw new Error("Received empty token from getToken");
                        } 
                        break;

                    case "close":
                            win.close();
                            break;
                    case "pick" :
                        console.log("Picked items:", JSON.stringify(command.data));

                        document.getElementById("pickedfiles").innerHTML =`<pre> ${JSON.stringify(command.data)} `;

                         port.postMessage({
                            type: "result",
                            id: message.data.id,
                            data: {
                                result: "success"
                            }
                        });
                        win.close();
                        break;

                    default:
                        console.warn("Unknown command received:", JSON.stringify(command.command));
                         
                        port.postMessage({ 
                            type: "result",
                            id: message.data.id,
                            data: {
                                result: "unknown_command",
                                command: command.command
                            },
                            isExpected: true,
                        });
                        break;
            } 
            break;       
    }
}
}