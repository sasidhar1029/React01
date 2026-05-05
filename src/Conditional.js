import { useState } from "react";

function Conditional() {
    const [status, setStatus] = useState(true);


    return (
        <div>
            {status && <h1>GoodMoring!!!!!!!!!!!!!</h1>}
        </div>
    );
    // if (status) {
    //     return (
    //         <div>
    //             <h1>Your product will be delivered on tomorrow</h1>
    //         </div>
    //     );
    // } else {
    //     return (
    //         <div>
    //             <h1>Your product will be delivered on Thrusday</h1>
    //         </div>
    //     );
    // }
}
export default Conditional;