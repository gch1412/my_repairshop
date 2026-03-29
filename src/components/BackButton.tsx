"use client"

import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { ButtonHTMLAttributes } from "react"

type PropsType = {
    title: string,
    className?: string,
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | null | undefined
} & ButtonHTMLAttributes<HTMLButtonElement>


export function BackButton({title, className, variant, ...props}: PropsType){
    const router = useRouter()

    return (
        <Button
            variant={variant}
            className={className}
            onClick={()=> router.back()}
            title={title}
            {...props}
        >
            {title}
        </Button>
    )
}