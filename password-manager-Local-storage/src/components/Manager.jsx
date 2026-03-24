import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { RiFileCopyLine, RiDeleteBin2Fill, RiEditBoxFill } from "@remixicon/react";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';



const Manager = () => {
    // const ref = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordarray, setpasswordArray] = useState([])
    const [copied, setCopied] = useState(null)
    const timeoutRef = useRef(null);
    const [showPass, setShowPass] = useState(false)
    const [visibleRows, setVisibleRows] = useState({});

    const getPasswords = async () => {

        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json();
        // let passwordArray;

        setpasswordArray(passwords)
        console.log(passwords);

    }

    useEffect(() => {
        // {-*-*-*-FOR LOCAL-STORAGE_*-*-*}
        // let passwords = localStorage.getItem('passwords');
        // // let passwordArray;
        // if (passwords) {
        //     setpasswordArray(JSON.parse(passwords))

        // }
        getPasswords();

    }, [])
    // {toggle function in table password}
    const toggleRowPassword = (id) => {
        setVisibleRows(prev => ({
            ...prev,
            [id]: true
        }));

        setTimeout(() => {
            setVisibleRows(prev => ({
                ...prev,
                [id]: false
            }));
        }, 1500);
    };


    //{*---Show-Password---*}
    // const showPassword = () => {
    //     if (ref.current.src.includes('assets/3.png')) {
    //         ref.current.src = 'assets/1.png'

    //     } else {
    //         ref.current.src = "assets/3.png"
    //     }
    // }
    //{*---Save-Password---*}
    const savePassword = async () => {
        const newEntry = { ...form, id: uuidv4() };

        // const updated = [...passwordarray, newEntry];

        // setpasswordArray(updated);
        // let res=
        await fetch("http://localhost:3000/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEntry)
        });

        // localStorage.setItem("passwords", JSON.stringify(updated));

        await getPasswords();
        setForm({ site: "", username: "", password: "" }); // clear inputs
    };

    //{*---Delete-Password---*}
    // {Brouser Confirmation message for delete}
    // const deletePassword = (id) => {

    //{*---Delete-Password---*}
    // {React-Toastify(react-library) Confirmation message for delete}



    const deletePassword = async (id) => {
        const res = await fetch(`http://localhost:3000/${id}`, {
            method: "DELETE",
        });

        if (!res.ok) {
            console.error("Delete failed");
        }

    };


    // const deletePassword = async (id) => {
    // const newEntry = { ...form, id };

    // const updated = passwordarray.filter(item => item.id !== id);
    // setpasswordArray(updated);
    // localStorage.setItem('passwords', JSON.stringify(updated));
    // let res = 
    // await fetch(`http://localhost:3000/${id}`, {
    //     method: "DELETE",
    //     // headers: { "Content-Type": "application/json" },
    // body: JSON.stringify(newEntry)
    //     });
    //     await getPasswords();
    // };
    //{*---Del-Confirmation-Message-Function---Delete-Password---*}

    const confirmDelete = (id) => {
        toast(
            ({ closeToast }) => (
                <div className="flex flex-col items-center text-center p-2">
                    <p>Delete this password?</p>

                    <div className="flex justify-center gap-2 mt-2">
                        <button
                            className="bg-red-500 px-2 py-1 rounded"
                            onClick={() => {
                                deletePassword(id);
                                closeToast();
                            }}
                        >
                            Yes
                        </button>

                        <button
                            className="bg-gray-500 px-2 py-1 rounded"
                            onClick={closeToast}
                        >
                            No
                        </button>
                    </div>
                </div>
            ),
            { autoClose: false }
        );
    };


    //{*---Edit-Password---*}
    const editPassword = (id) => {
        const entry = passwordarray.find(e => e.id === id);

        setForm(entry);

        const updated = passwordarray.filter(i => i.id !== id);
        setpasswordArray(updated);
        // localStorage.setItem("passwords", JSON.stringify(updated));
    };

    // {Password-Toggle }
    const togglePassword = () => {
        setShowPass(prev => !prev);


    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const copyToClipboard = (text, key) => {
        toast('📋 Copy To Clipboard!', {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        })
        navigator.clipboard.writeText(text);
        setCopied(key);

        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
            setCopied(null);
        }, 1500);
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={1500}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            // transition={Bounce/}
            />
            <div className="absolute top-0 z-[-2] h-[110vh] w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"
            ></div>

            <div
                className="container mx-auto h-screen overflow-hidden "
            >
                <div
                    className=' flex flex-col justify-center items-center leading-18'
                >
                    <h1 className='flex  justify-center items-center text-[2.7vw] lg:text-[2vw] font-[Frijole] font-extrabold text-cyan-700'>
                        <span
                            className='text-green-800 text-[5vw]'>&lt;</span>
                        Pass<span className='text-green-800'>OP</span>
                        <span
                            className='text-green-800 text-[5vw]'>/&gt;</span>
                    </h1>

                    <p
                        className='text-[3.4vw]  font-[Foldit]'>
                        Your Own Password-Manager
                    </p>
                </div>
                <div
                    className="text-white flex flex-col p-[1vw]"
                >
                    <input
                        value={form.site}
                        onChange={handleChange}
                        placeholder='Enter Url Of Your Web Site'
                        type="text"
                        name='site'
                        id=''
                        className='bg-blue-300 border-2 m-[.5vw] rounded placeholder-cyan-950 h-[4vh] text-black pl-[1em] text-[1em]'
                    />
                    <div
                        className='flex w-full  justify-between'
                    >
                        <input
                            value={form.username}
                            onChange={handleChange}
                            name='username'
                            placeholder='Enter Username'
                            type="text"
                            className='bg-blue-300 placeholder-cyan-950  placeholder-black" border-2 m-[.5vw] rounded w-full text-black pl-[1em] text-[1em]'
                        />

                        <div
                            className='relative flex items-center'
                        >
                            <input
                                value={form.password}
                                onChange={handleChange}
                                placeholder='Enter Password'
                                type={showPass ? "text" : "password"}
                                name='password'
                                className='bg-blue-300  placeholder-cyan-950 placeholder-black" border-2 m-[.5vw] rounded w-[20vw] h-[4vh] text-black pl-[1em] text-[1em]'
                            />
                            <span
                                className='absolute right-6 text-black text-[2vh] flex justify-center cursor-pointer items-center'
                                //  onClick={showPassword}
                                onClick={togglePassword}
                            >
                                <img
                                    //  ref={ref}
                                    className='p-2 '
                                    width={45}
                                    src={showPass ? "assets/3.png" : "assets/1.png"}
                                    alt="" />
                                {/* <lord-icon
                                    src="https://cdn.lordicon.com/uvofdfal.json"
                                    trigger="hover"
                                >
                                </lord-icon> */}
                            </span>
                        </div>

                    </div>
                    <div
                        className='flex justify-center  py-[.4vw] pr-[9vw]'>
                        <button
                            className='flex justify-evenly items-center bg-green-500 rounded  w-[19vw] lg:w-[10vw] border text-[2.9vw] lg:text-[1.2vw] px-[1.2vw] cursor-pointer  hover:bg-cyan-700'
                            onClick={savePassword}>
                            Save
                            <lord-icon
                                src="https://cdn.lordicon.com/gzqofmcx.json"
                                trigger="hover" colors="primary:#fff,secondary:#00ff00" >


                            </lord-icon>
                        </button>
                    </div>
                    <div
                        className='passwords flex flex-col justify-start items-center bg-gray-800 rounded hover:border mt-[4vh] h-[45vh] overflow-y-auto overflow-x-hidden'>
                        <h2
                            className='text-[2vw] lg:text-[1.2vw] uppercase'>
                            Your Passowrds
                        </h2>
                        {passwordarray.length === 0 && <div className='text-red-700 text-[2vw] lg:text-[1.2vw]'>
                            No Passwords To Show
                        </div>}
                        {passwordarray.length != 0 &&
                            <table className="table-auto w-full  m-4 ">
                                <thead className='bg-cyan-800  rounded-4xlxl'>
                                    <tr className=''>
                                        <th>site</th>
                                        <th>username</th>
                                        <th>Passowrd</th>
                                        <th>Actions</th>


                                    </tr>

                                </thead>
                                <tbody >
                                    {passwordarray.map((item, index) => {
                                        return (
                                            <tr key={index}  >
                                                {/* {****-----Site---td--Div---****} */}
                                                <td className='text-center w-[20%] py-[0.5vh]'>
                                                    <div className='flex items-center justify-start gap-2 pl-[4vw]'>
                                                        <a href={item.site} target='_blank' className='hover:text-blue-500 truncate w-[11vw]' >{item.site}</a>

                                                        <button onClick={() => copyToClipboard(item.site, `${index}-site`)}>
                                                            {copied === `${index}-site`
                                                                ? <span className='text-green-500 animate-pulse'>Copied ✔️</span>
                                                                : <RiFileCopyLine className='hover:invert cursor-pointer' />
                                                            }
                                                        </button>

                                                    </div>
                                                </td>

                                                {/* {****-----username---td--Div---****} */}

                                                <td className='text-center w-[20%] py-[0.5vh]'>
                                                    <div className='flex items-center justify-start gap-2'>
                                                        <a href={item.username} target='_blank' className='hover:text-blue-500 truncate w-[11vw]'
                                                        >
                                                            {item.username}
                                                        </a>
                                                        <button onClick={() => copyToClipboard(item.username, `${index}-username`)} className='relative'>
                                                            {copied === `${index}-username`
                                                                ? <span className='text-green-500 animate-pulse'>Copied ✔️</span>
                                                                :
                                                                <RiFileCopyLine className='hover:invert cursor-pointer' />
                                                            }
                                                        </button>
                                                    </div>
                                                </td>
                                                {/* {****-----password---td--Div---****} */}

                                                <td className='text-center w-[20%]'>
                                                    <div className='flex items-center justify-center gap-2'>
                                                        {/* <a
                                                            href={item.password}
                                                            target='_blank'
                                                            className='hover:text-blue-500 truncate max-w-[calc(100% - 24px)]'
                                                        //   type={showPass ? "text" : "password"}
                                                        >
                                                            {item.password}
                                                        </a> */}
                                                        <span className="truncate max-w-[120px] inline-block">
                                                            {visibleRows[item.id]
                                                                ? item.password
                                                                : "•".repeat(item.password.length)}
                                                        </span>
                                                        <button
                                                            onClick={() => {
                                                                copyToClipboard(item.password, `${index}-password`);
                                                                toggleRowPassword(item.id);
                                                            }} className='relative'>
                                                            {copied === `${index}-password`
                                                                ? <span className='text-green-500 animate-pulse'>Copied ✔️</span>

                                                                :

                                                                <RiFileCopyLine className=' hover:invert cursor-pointer' />
                                                            }
                                                        </button>
                                                    </div>
                                                </td>
                                                {/* {****-----actions---td--Div---****} */}
                                                <td className='text-center w-[20%]'>
                                                    <div className='flex justify-center items-center gap-4 pr-4'>
                                                        <div className='flex items-center justify-between bg-red-600 hover:bg-cyan-900 gap-1 p-[0.5vw] rounded-[0.3vw] my-[1vw] cursor-pointer'
                                                            //  onClick={() => { deletePassword(item.id) }}
                                                            onClick={() => confirmDelete(item._id)}


                                                        >
                                                            <span>Del</span>
                                                            <span><RiDeleteBin2Fill className='hover:invert' /></span>
                                                        </div>

                                                        <div
                                                            className='flex items-center justify-between bg-green-600 hover:bg-cyan-900 gap-1 p-[0.5vw] rounded-[0.3vw] my-[1vw] cursor-pointer'
                                                            onClick={() => editPassword(item.id)}
                                                        >
                                                            <span>Edit</span>
                                                            <span><RiEditBoxFill className='hover-invert' /></span>
                                                        </div>

                                                    </div>
                                                </td>

                                            </tr>

                                        )

                                    })}



                                </tbody>
                            </table>}
                    </div>
                </div>
            </div >

        </>
    )
}

export default Manager