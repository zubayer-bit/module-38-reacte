import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlag}) => {
    // console.log(country); 

    //state:data gulu array te ace
    const [visited, setVisited]= useState(false);  //by default amr kono country te visit kora thakbe na.by default "visited" ar value false thakbe....and "not visited" show kora thakbe


    //event-handler
    //if condition use kore
    //ternery use kore
    const handleVisited = () =>{
        // setVisited(true);   //button click korle setvisited(true) hoa jacce...

        //4 ta way show kora hocce:dynamic(visited/not visited) show korar jonno...

        //1: if codition aa...visited=true...then click korle==false hobe....
        //click korar time aa jokhon visited=true thakbe...tokhon ee ---> false aa asbe...otherwise true ee theke jabe
        // if(visited){
        //     setVisited(false);
        // }
        // else{
        //     setVisited(true);
        // }

        //2:ternary use kore[click korle visited ar value true obostai ace...so..setVisited ar moddhe visited ar ture value asbe...then---> false execute hobe, abar..visited ar value jodi "false" obostai thake...tokhon click korle...setVisited ar "visited" ar value false asbe so--> true execute hobe]
        //in-short: visited ar value true thakle--> false execute hobe...otherwise---> true execute hobe
        // setVisited(visited ? false : true);


        //3:(!) logical not use kora hocce
        setVisited(!visited)

        //count ar code:
        handleVisitedCountries(country);  //country ar vitore all data ace...
        //4:
    }
    return (
         // visited hole class(country-visited) pabe..country class to acei
        // {`country ${visited && 'country-visited'}`}--> mane "visited" jodi "true hoa" tahole "country-visited" "class" tao pabe,
        // &&--> logical and---> ata dile 2ta condition ee add hobe.."visited" true buja be, 'country-visited' calss tao pabe div ta...
        //tamplte string(``) af vitore jeheto likhlam...tai ${je kono js likha jabe} use korlam

        //one:-way
        // <div className={`country ${visited && 'country-visited'}`}>

        //another-way

        //{`country ${visited ? 'country-visited' : 'country-not-visited'}`} --> {1st-bracket}-->for dynamic, {``}-->tamplet string use korlam coz multiple code use hobe,

        //conditional css class use korar method....
        <div className={`country ${visited ? 'country-visited' : 'country-not-visited'}`}> 
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            {/* Name: Jamaica */}
            <h3>Name: {country.name.common}</h3>  
            <p>Population: {country.population.population}</p>

            {/* use ternery condition */}
            <p>Areas: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small country"}</p>

            <button onClick={handleVisited}>
                {/* visited ar value jodi --> true hoa...tahole show korbe--> 'Visited'....rr jodi visited ar value "false" hoa tahole show korbe--> Not visited */}
                {visited ? 'Visited' : 'Not Visited'}
            </button>

            {/* jesob country te visit kora hoa ce...se country gulur flag add hobe */}
            {/* acca country ar <div> gulur vitore btn click korle jodi kico change hoa tahole ar jonno je "state" ti declare kora hobe....seta oi <div> ar vitorei korte hobe */}

            {/*Problem:1 akti function name ar pore () dile function ti automatic call hoa jabe....ar vitorer console ar value show korbe auto...btn rr click korte hobe na
 */}
            {/* <button onClick={handleVisitedFlag(country.flags.flags.png)}>Add Visited Flag</button>   */}

            {/* solution:1 (array function declare korbo,ar vitore handleVisitedFlag(country.flags.flags.png) ake dibo,tahole ar auto active hoa thakbe na) */}
            <button onClick={() => { handleVisitedFlag(country.flags.flags.png)}}>Add Visited Flag</button> 
        </div>
    );
};

export default Country;