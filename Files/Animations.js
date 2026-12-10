//Imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraPresetsControl,UmbraTranslationsNexus,UmbraAnimations} from "../Umbra/Umbra.js"



//Vars

export let SlideForRightAnimationBluePrint = {
  Id:'SlideForRightAnimation',
  Pc:{
    Properties:{
      marginLeft:{
        StartIn:-500,
        EndIn:0,
        Metric:'px',
    },

      opacity:{
      StartIn:0,
      EndIn:1,
      
    },
    scale:{
      StartIn:0,
      EndIn:1,
    }
  },
    

   Repeat:0,
   Time:1000,
   FrameRate:60,
   Curve:'Ease-Out-Smooth',
  },
  
  Mobile:{
 Properties:{
    marginLeft:{
        StartIn:-500,
        EndIn:0,
        Metric:'px',
    },
      opacity:{
      StartIn:0,
      EndIn:1,
      
    },
    scale:{
      StartIn:0,
      EndIn:1,
    }
  },
    

   Repeat:0,
   Time:1000,
   FrameRate:60,
   Curve:'Ease-Out-Smooth',
  }

};




//Functions


UmbraAnimations.New('SlideForRightAnimation',SlideForRightAnimationBluePrint);