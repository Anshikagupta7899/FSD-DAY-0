console.log("before function invokation")
const waitforsometime = (sec)=>{
    settimeout(() => {
        console.log("inside set time out  function");
    } , sec)
    }
    const aync_using_set_timeout = () =>{
        console.log("inside ");
        waitforsometime(5000);
        console.log("after waitfor some");
    }
    aync_using_set_timeout();
    console.log("after function invokation");