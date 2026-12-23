import { createController } from "./stomp/shoeinit.js";
const controller = await createController();
var frame = controller.createFrame(document.getElementById('proxy-frame'));
frame.go("https://example.com")




    const urlForm = document.getElementById('urlForm');
    const urlBar = document.getElementById('urlBar');

    urlForm.addEventListener('submit', function(event) {
      event.preventDefault(); 
      let url = urlBar.value.trim();
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
      frame.go(url);
    });