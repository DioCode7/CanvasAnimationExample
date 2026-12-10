//Imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraTranslationsNexus} from "../Umbra/Umbra.js"


//Vars


export let MainPageLayoutBlueprint = {
  Parent:"MainSceneContainer",
  MainContainers:{
   Header:{
    Id:"HeaderContainer",
    Type:"div",
    Preset:"Header",
   },
   
        Canvas:{
            Id:'MainCanvas',
            Type:'canvas',
            Style:{
                marginLeft:'50%',
                marginTop:'35px',
                transform:'translateX(-50%)',
                width:'900px',
                height:'500px',
                backgroundColor:['rgba(0,0,0,0.3)','rgba(255,255,255,0.3)'],

            },
        },
   
   Credits:{
    Id:"Credits",
    Type:"div",
    UmbraClass:"TextClass",
    Style:{
    fontSize:"12px",
    marginTop:"75px",
    marginLeft:"35px",

    },
    Text:"Diogo Alves"
   }
  }
};


//Functions