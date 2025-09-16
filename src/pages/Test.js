
import React, {useState, useEffect, useMemo, useCallback } from 'react'
import { fromEvent, interval } from 'rxjs';
import { map, throttleTime } from 'rxjs/operators';
 import { PublicClientApplication } from "https://cdn.jsdelivr.net/npm/@azure/msal-browser@3.27.0/+esm";

const Test = (props) => {
        const [nav, setNav] = useState(0);

        function abc(){
                    var x = 'adpabc'
                var y = 'adxdbc'
                var cost = 6;

                var max =0, count = 0;
                var left = cost;
                for(var i =0; i < x.length; i++){
                    var diff = Math.abs(x[i].charCodeAt(0) - y[i].charCodeAt(0))
                    left = left - diff;
                    if(left >=0)
                    {
                            count++;
                            if(count >= max){
                                max = count;
                            }
                    }
                    else{
                        count = 0;
                        left = cost;
                    }
                }
                    return max;
                }
         var result = abc();
        console.log("Result of abc function:", result);

        // Observable Example 1: mouse clicks
        const clicks$ = fromEvent(document, 'click');
   //     clicks$.subscribe(event => console.log('Click at:', event.clientX, event.clientY));

        // Example 2: interval timer
        const timer$ = interval(1000); // emits 0,1,2... every second
      //  const subscription = timer$.subscribe(val => console.log('Tick:', val));

        // Later, stop it
  //      setTimeout(() => subscription.unsubscribe(), 5000);
    
    useEffect(() => {
        // var count = 0
        // var call = async () => {
        //     var f = await fetch('https://jsonplaceholder.typicode.com/todos/')
        //     var data = await f.json();
        //     var d = data[count]
        //     console.log(d);
        //      setNav(d);
        // }
        // call();
        // var intv = setInterval(async () => {
        //        call();
        //     count++
        // }, 2000);
        
        // return () => clearInterval(intv);
    },[])

    const MyComponent = React.memo(({ name, age }) => {
          console.log("Rendering MyComponent");
          return <div>Hello {name} with age {age}</div>;
        });

      const expensive =  useCallback(() => {
        var  c = 0;
        for(var i = 0; i < 200; i++){
            c++;
        }
        console.log('result of expensive cal ----------> ' + c);
        return c;
      }, [] )

      ////////////////////////////////////Test method to login via MSAL///////////////////////////////////////////////


      const handleMSALLogin = async () =>{
           const msalConfig = {
                auth: {
                    clientId: "46f06ee4-e628-435e-b5b4-abfa8f1c6d99",
                    authority: "https://login.microsoftonline.com/9270fa44-d020-4616-bc77-67f937042f58",
                    redirectUri: "http://localhost:3000"
                }
                };

                const msalInstance = new PublicClientApplication(msalConfig);

              try {
                        // ✅ initialize first
                    await msalInstance.initialize();

                    // ✅ now acquire token
                    const tokenResponse = await msalInstance.acquireTokenPopup({
                    scopes: ["api://237a183a-206d-4b27-b07e-274e1aec7273/customers.read"]
                    });

                    console.log("Access Token:", tokenResponse.accessToken);
                } catch (err) {
                    console.error(err);
                }
      }

      
      ///////////////////////////////////////////////////////////////////////////////////

        return(
            <>
                <div>
                    test comp : check console
                </div>
                <p>Nav : {nav && nav.id} </p>
                <div>
                    <MyComponent name={nav.title} age={nav.id}/>
                </div>
                <div>
                    Expensive : {expensive()}
                </div>
                <button onClick={handleMSALLogin}>MSAL</button>
            </>
        )
}

export default Test