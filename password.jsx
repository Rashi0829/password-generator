import React, { useState } from 'react'

function Password() {
    const [password, setPassword] = useState(``)
    const [length, setLength] = useState(``);
    const [copy, setCopy] = useState(false)
    function Generate() {
        const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let newPassword = "";

        for (let i = 0; i < Number(length); i++) {
            newPassword = newPassword + characters[
                Math.floor(Math.random() * characters.length)
            ];
        }

        setPassword(newPassword);
        console.log(length)
    }
    function Reset() {
    setPassword('');
    setLength('');
    setCopy(false);
}
    return (
        <div><h1 className="heading">password Generator</h1>
            <input type="text" className="input1"
                placeholder='set password length'
                value={length}
                onChange={(e) => setLength(e.target.value)} />
            
            <input type="text" className="input"
                placeholder='your password'
                value={password}
                onChange={(e) => setPassword(e.target.value)} readOnly />
            
            <button className="button1" onClick={() => Generate()}>Generate passsword</button>
            <button className="button2"  onClick={() =>{  navigator.clipboard.writeText(password);
setCopy(true);}}>{copy ? "Copied!" : "Copy"}</button>
<button className="button3" onClick={Reset}>
    Reset
</button>
        </div >
    )
}
export default Password;
