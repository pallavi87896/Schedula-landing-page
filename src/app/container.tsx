import React from "react";
import { cn } from "../libs/utils";
export const Container=({
    children,
    className,
}:{
    children:React.ReactNode;
    className?:string;
})=>{
    return <div className="flex justify-center"> <div className={cn("max-w-7xl mx-auto w-full px-6 relative z-10", className)}>{children}</div>
    </div>
};
