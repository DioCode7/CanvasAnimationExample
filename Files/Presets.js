//Imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraPresetsControl,UmbraTranslationsNexus,UmbraAnimations} from "../Umbra/Umbra.js"

//Vars


//Functions



UmbraPresetsControl.Create("Header",{
    Type:"div",
    UmbraClass:"BasicContainer",
    Style:{
  width: "100%",
  height: "100px",
  backgroundColor: ["rgb(255, 255, 255)","rgb(14, 14, 14)"],
  boxShadow: ["0px 0px 10px rgba(0, 0, 0, 0.5)","0px 0px 10px rgba(255, 255, 255, 0.1)"],
    },
    Childs:{
    Title:{
        Id:"HeaderTitle",
        Type:"div",
        UmbraClass:"TitleClass",
        Style:{
            width:'100%',
            textAlign:'center',
            marginTop:"30px",
            marginLeft:'0px',
        },
        Text:UmbraTranslationsNexus.Get("HeaderTitleTranslation"),
        Listener:{
            UmbraViewportLogic:{
                Action:"HeaderTitleFn",
            Params:['SlideForRightAnimation','HeaderTitle',],
            
            }
        }
    }
    }
    
}
);   
