//imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraListenersControl,UmbraComponentRender,UmbraDOMControl} from "./Umbra/Umbra.js"
import "./Files/Translations.js"
import "./Files/Animations.js"
import "./Files/Listeners.js"
import {MainSceneTrigger} from "./Files/ScenesTriggers.js"
import "./Files/Presets.js"
import "./Files/Classes.js"

//Vars
let Canvas;
let CanvasContext2D;
let test = 0;
let World = {

};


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

//CanvasContext2D.fillStyle = "#FF0000";
//CanvasContext2D.fillRect(75, 75, 50, 50);

World.Sky = {
    x: 0, y: 0,
    Width: 900, Height: 500,
    Color: "#87CEEB",
    Context: "Rect"
};


World.Sun = {
    x: 730, y: 65,
    Width: 65, Height: 65,
    Color: "#FFD54F",
    Context: "Circle"
};

World.Cloud1 = {
    x: 130, y: 75,
    Width: 90, Height: 30,
    Color: "#FFFFFF",
    Context: "Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            y:{
        Increment:0.1,
        Max:160,
        Min:75,
        Pause:50,
        PauseTime:0
            },
            x:{
  Increment:0.1,
        Max:300,
        Min:130,
        Pause:50,
        PauseTime:0
            }
        },


    },
};

World.Cloud2 = {
    x: 350, y: 110,
    Width: 110, Height: 30,
    Color: "#FFFFFF",
    Context: "Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            y:{
        Increment:0.1,
        Max:200,
        Min:110,
        Pause:50,
        PauseTime:0
            }
        }


    },
};

World.Cloud3 = {
    x: 610, y: 155,
    Width: 80, Height: 25,
    Color: "#FFFFFF",
    Context: "Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:0.1,
        Max:700,
        Min:610,
        Pause:50,
        PauseTime:0
            }
        }


    },
};


World.Mountain1 = {
    x: 0, y: 270,
    Width: 230, Height: 160,
    Color: "#78909C",
    Context: "Triangle"
};

World.Mountain2 = {
    x: 170, y: 300,
    Width: 260, Height: 130,
    Color: "#607D8B",
    Context: "Triangle"
};

World.Mountain3 = {
    x: 550, y: 260,
    Width: 300, Height: 170,
    Color: "#78909C",
    Context: "Triangle"
};







World.Flower1 = {
    x: 520, y: 465,
    Width: 8, Height: 8,
    Color: "#FFEB3B",
    Context: "Circle"
};

World.Flower2 = {
    x: 570, y: 470,
    Width: 8, Height: 8,
    Color: "#E91E63",
    Context: "Circle"
};

World.Flower3 = {
    x: 760, y: 465,
    Width: 8, Height: 8,
    Color: "#FFFFFF",
    Context: "Circle"
};

World.Rock1 = {
    x: 220, y: 465,
    Width: 25, Height: 12,
    Color: "#757575",
    Context: "Rect"
};

World.Rock2 = {
    x: 880, y: 465,
    Width: 15, Height: 10,
    Color: "#616161",
    Context: "Rect"
};
World.Head = {
    Width:25,
    Height:25,
    x:75,
    y:350,
    Color:"rgb(255, 189, 158)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:75+400,
        Min:75,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.Hair = {
    Width:25,
    Height:10,
    x:75,
    y:340,
    Color:"rgb(63, 43, 25)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:75+400,
        Min:75,
        Pause:300,
        PauseTime:0
            }
        }


    },
};

World.EyeLeft = {
    Width:5,
    Height:5,
    x:75+4,
    y:357,
    Color:"rgb(255, 255, 255)",
    Context:"Rect",
       Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
        
        x:{
        Increment:1,
        Max:75+4+400,
        Min:75+4,
        Pause:300,
        PauseTime:0
            }
        }


    },

};
World.EyeRight = {
    Width:5,
    Height:5,
    x:75+4+11,
    y:357,
    Color:"rgb(255, 255, 255)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
        
              x:{
        Increment:1,
        Max:75+4+11+400,
        Min:75+4+11,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.Body = {
    Width:30,
    Height:55,
    x:72.5,
    y:375,
    Color:"rgb(255, 85, 0)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:72.5+400,
        Min:72.5,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.LeftArm = {
    Width:15,
    Height:13,
    x:58,
    y:375,
    Color:"rgb(255, 85, 0)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:58+400,
        Min:58,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.RightArm = {
    Width:15,
    Height:13,
    x:72.5+29.5,
    y:375,
    Color:"rgb(255, 85, 0)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:72.5+29.5+400,
        Min:72.5+29.5,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.LeftHand = {
    Width:14,
    Height:35,
    x:59,
    y:388,
    Color:"rgb(255, 189, 158)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:59+400,
        Min:59,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.RightHand = {
    Width:14,
    Height:35,
    x:72.5+29.5,
    y:388,
    Color:"rgb(255, 189, 158)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:72.5+29.5+400,
        Min:72.5+29.5,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.LeftLeg = {
    Width:14,
    Height:50,
    x:72.5,
    y:429,
    Color:"rgb(17, 17, 17)",
    Context:"Rect",
      Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:72.5+400,
        Min:72.5,
        Pause:300,
        PauseTime:0
            }
        }


    },
};

World.RightLeg = {
    Width:14,
    Height:50,
    x:72.5+16,
    y:429,
    Color:"rgb(17, 17, 17)",
    Context:"Rect",
    Animation:{
        AlternateReverse:true,
        Stage:"Linear",
        Props:{
            x:{
        Increment:1,
        Max:72.5+16+400,
        Min:72.5+16,
        Pause:300,
        PauseTime:0
            }
        }


    },
};
World.Ground = {
    Color:'green',
    Context:'Rect',
    x:0,
    y:429+50,
    Width:900,
    Height:21,

};



function CreateCanvasElements(Obj){
    
const Canvas = document.getElementById('MainCanvas');

console.error('Canvas',Canvas);
const CanvasContext2D = Canvas.getContext("2d");
console.error('context',CanvasContext2D);
for(let i = 0;i<Object.keys(Obj).length;i++){
  function Render(){
    let ActualPart = Object.keys(Obj)[i];
    let Part = Obj[ActualPart];
   if (Part.Context == "Rect") {

    CanvasContext2D.fillStyle = Part.Color;

    CanvasContext2D.fillRect(
        Part.x, Part.y,
        Part.Width, Part.Height
    );


}
else if (Part.Context == "Circle") {

    CanvasContext2D.fillStyle = Part.Color;

    CanvasContext2D.beginPath();

    CanvasContext2D.arc(
        Part.x,
        Part.y,
        Part.Width / 2,
        0,
        Math.PI * 2
    );

    CanvasContext2D.fill();

}
else if (Part.Context == "Triangle") {

    CanvasContext2D.fillStyle = Part.Color;

    CanvasContext2D.beginPath();

    CanvasContext2D.moveTo(
        Part.x + Part.Width / 2,
        Part.y
    );

    CanvasContext2D.lineTo(
        Part.x,
        Part.y + Part.Height
    );

    CanvasContext2D.lineTo(
        Part.x + Part.Width,
        Part.y + Part.Height
    );

    CanvasContext2D.closePath();
    CanvasContext2D.fill();


    }
   // requestAnimationFrame(Render);
    };
    Render();

};

};

const StageDispatcher = {
"Linear":LinearInterpolation,
"Reverse":ReverseInterpolation,
};
 
function LinearInterpolation(Min,Max,i,PValue){
 return PValue += i;
};

function ReverseInterpolation(Min,Max,i,PValue){
  return PValue -= i;
};
window.onload = ()=>{
    function ClearAndAnimate(Obj){
const Canvas = document.getElementById('MainCanvas');
Canvas.width = 900;
    Canvas.height = 500;
    CreateCanvasElements(World);

    for(let i = 0;i<Object.keys(Obj).length;i++){
        
         let ActualPart = Object.keys(Obj)[i];
    let Part = Obj[ActualPart];
    if(Part.Animation){
        
        let Animation = Part.Animation;
        console.error("Prop",Animation.Props);
        for(let p = 0;p<Object.keys(Animation.Props).length;p++){
            
            let Prop = Object.keys(Animation.Props)[p];
            let P = Animation.Props[Prop];
            let I = P.Increment;
            let Min = P.Min;
            let Max = P.Max;
            let Pause = P.Pause;
            let PauseTime = P.PauseTime;
  console.error('PauseTime',PauseTime,Pause);
            if(PauseTime > 0) {
                P.PauseTime -= 1;
                
            }else{
         
            let PValue = Part[Prop];

     let NValue = StageDispatcher[Animation.Stage](Min,Max,I,PValue);
     Part[Prop] = NValue;

     console.error("NValue",NValue);
     if(Min>=NValue){
          P.PauseTime = Pause;

        Animation.Stage = "Linear";
       
     }else if(Max<=NValue){
        P.PauseTime = Pause;
     Animation.Stage = "Reverse";
     }
            }
    }
    }
    }

        requestAnimationFrame(()=>ClearAndAnimate(World));
    };
    ClearAndAnimate(World);


};




