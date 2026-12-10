//imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraListenersControl,UmbraComponentRender,UmbraDOMControl} from "./Umbra/Umbra.js"
import "./Files/Translations.js"
import {MainSceneTrigger} from "./Files/ScenesTriggers.js"
import "./Files/Presets.js"
import "./Files/Classes.js"

//Vars


//Functions
window.name = "Main";
console.log('UmbraCore',UmbraCore);
       
  Umbra.Genesis(["../main.js"]);



MainSceneTrigger();
UmbraApplyStyles("Body",{
        "width":"100%",
    "height":"100%",
    "overflowX": "hidden",
    "margin":"0",
    "padding":"0",
    },
"Declared",false,false,window.name);
