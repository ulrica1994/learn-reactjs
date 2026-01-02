import { useState } from "react";

interface ColorProps {
  color?: string;
}
 const firstUpperCase = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
const ColorComponent = ({color = "blue"}: ColorProps) => {
  return (
    <div className={`text-${color}-500 bg-${color}-100 shadow-lg rounded-lg p-4 text-center m-4`}>
      <h2 className="text-2xl font-bold m-4 text-shadow-2xs">{firstUpperCase(color)} Component</h2>
      <p className="text-sm">This is a {color} component.</p>
    </div>
  );
};
interface ColorSelectorProps {
  color: string;  //父组件传递参数
  setColor: (color: string) => void; //父组件回调函数
}
const ColorSelector = ({color, setColor}: ColorSelectorProps) => { 
  return (
    <button 
      className={`shadow-lg text-lg font-bold text-${color}-500 bg-${color}-100 w-24 h-24 mt-4 px-4 py-2 rounded-full m-1 cursor-pointer border-none`} 
      onClick={() => setColor(color)}
      aria-label={`Select ${color} color`}
    >{firstUpperCase(color)}</button>
  )
};
// 接收父组件传递的颜色数组
interface ColorfulComponentProps {
  colors: string[];
}
const ColorfulComponent = ({colors}:ColorfulComponentProps) => {
  // 保存当前选择的颜色
  const [color, setColor] = useState(colors[0]);

  return (
    <div className={`text-${color}-500 bg-${color}-100 shadow-lg rounded-lg p-4 text-center m-4`}>
      <h2 className="text-2xl font-bold m-4 text-shadow-2xs">Colorful Component - {firstUpperCase(color)}</h2>
      <p className="text-sm">This is a colorful component.</p>
      <div className="flex justify-center">
        {colors.map((c) =>{
          return (
            // 传递参数和回调函数
            <ColorSelector key={c} color={c} setColor={setColor} />
          )
        }
         )}
      </div>
    </div>
  );
};

const  App = () =>{
  const colors = ["red","green","blue","gray"];
  return (
    <div className="flex flex-col items-center justify-center bg-zinc-100 min-h-screen">
      <h1 className="text-3xl font-bold text-purple-500 my-8 text-shadow-lg">React Colorful App</h1>
      <div className="flex flex-wrap justify-center items-center">
        {colors.map((c) => (
          <ColorComponent key={c} color={c} />
        ))}
      </div>
      
      <ColorfulComponent colors={colors} />
    </div>
  )
}

export default App
