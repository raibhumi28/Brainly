import type { ReactElement } from "react";



type Variants = "primary" | "secondary";
interface ButtonProps{
    variant : Variants;
    size : "sm" | "md"|"lg";
    text : string ;
    startIcon ?: ReactElement;
    onClick ?: () => void;
    fullWidth ?: boolean;
    loading ?: boolean;
}

const variantStyles = {
    "primary" : "bg-purple-600 text-white",
    "secondary" : "bg-purple-200 text-purple-600"
}

const sizeStyle = {
    "sm" : " py-1 px-2",
    "md" : "py-2 px-4",
    "lg" : "py-4 px-6"
}

const defaultStyle = "px-4 py-2 rounded-md m-2 font-light "

export const Button = ({variant ,size , text , startIcon , onClick , fullWidth , loading} : ButtonProps) => {

   return <button onClick={onClick} className={`${variantStyles[variant]} ${defaultStyle} ${sizeStyle[size]} 
   ${fullWidth? " w-full flex justify-center items-center " : "" } ${loading ? "opacity-45" : ""} `} disabled={loading}> 
   <div className="flex item centre pr-2">
    {startIcon ? <div className="pr-2"> {startIcon} </div> : null} {text} </div>
    </button>
}

<Button variant ="primary" size="md" onClick={() => {}} text={"asa"} />
 

 