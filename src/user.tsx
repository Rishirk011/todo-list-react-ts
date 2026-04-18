import type { details } from "./App";

type det=details &{
    admin:string;
}

function Adm ({admin}:Pick<det,"admin">){
    return <>
        <h2>admin: {admin}</h2>
    </>
}

export default Adm