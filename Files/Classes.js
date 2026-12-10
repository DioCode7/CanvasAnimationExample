//Import
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraPresetsControl,
    UmbraClassesControl} from "../Umbra/Umbra.js"

//Vars


//Functions


UmbraClassesControl.Create("BasicContainer",{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
    })

UmbraClassesControl.Create("TitleClass",{
    color:['rgb(69, 12, 95)','rgb(90, 6, 83)'],
    fontSize:"24px",
    fontWeight:"bold",
    fontFamily:"Arial, sans-serif",
    fontStyle:"normal",
    letterSpacing:"0.5px",
    userSelect:"none",
    
    });

    
UmbraClassesControl.Create("TextClass",{
    color:['rgb(90, 90, 90)','rgb(255, 255, 255)'],
    fontSize:"12px",
    fontWeight:"bold",
    fontFamily:"Arial, sans-serif",
    fontStyle:"normal",
    letterSpacing:"0.5px",
    userSelect:"none",
    
    });

