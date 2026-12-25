"use client";

import React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { logoutAccount } from "@/lib/actions/movement"

// Code	Meaning
// user?.	Checks whether the user exists.
// name?.	Checks whether the name exists.
// [0]	Retrieves the first character of the name.
// "\|\| ""U"""	Displays U if the name is unavailable or empty.
// "\|\| ""User"""	Displays User if the name is unavailable or empty.

const Footer = ({ user, type = "desktop" }: FooterProps) => {
    const router = useRouter()

    const handleLogOut = async () => {
        const loggedOut = await logoutAccount()

        // if you log out, it will take you to the sign-in page
        if (loggedOut) router.push('/sign-in')
    }
    return (
        <footer className="footer">
            <div className= {type === "mobile" ? "footer_name-mobile" : "footer_name"}>
                <p className="text-xl font-bold text-gray-700">
                    {user?.name?.[0] || "U"}
                </p>
            </div>
            {/* the bigger the number, the darker the gray text will be */}
            <div className={type === "mobile" ? "footer_email-mobile" : "footer_email"}>
                <h1 className="text-14 truncate text-gray-700 font-semibold">
                    {user?.name || "User"}
                </h1>

                <p className="text-14 truncate font-normal text-gray-600">
                    {user?.email || "Email"}
                </p>
            </div>

            {/* <div className="footer_image onClick={handleLogOut}">
                <Image src="icons/logout.svg" fill alt="jsm"/>
            </div> */}

            <button
                type="button"
                className="footer_image cursor-pointer"
                onClick={handleLogOut}
            >
                <Image src="/icons/logout.svg" fill alt="Logout"/>
            </button>

        </footer>
    )
}

export default Footer