// //1:
// function Countries(){
//     return(
//         <div>

//         </div>
//     )
// }


// //2:
// const Countries = () =>{
//     return(
//         <div>

//         </div>
//     )
// }

//ai code ta use korle "easily" component make kore dibe:(rsc) [react extension pack install korar pore ai code kaj korbe]
import React, { useState } from 'react';
import { use } from 'react';
import Country from '../Country/Country';
import './Countries.css'

//Promise data loading from api
const Countries = ({countriesPromise}) => {
//----------------------------------------------data parent to child----(start)-----------
    //"parent div" theke data "child-div" aa rakhar code (variable declare)
    //1: state declare: jekhane state declare korbo...."event-handler" oi khanei set korbo...atai rules
    const [visitedCountries, setVisitedCountries] = useState([])   //useState() ar vitore 0/true/count num/ country name/object etc rakha jai...mane amr ki drkr seta set kore dite pari...//rr useState() ar vitore jodi" multiple info" set korte chai tahole "array" set korte hobe......akhane "visitedCountries" ar index=0 hoa ace..

    //2:another state declare kora hocce-->Add Visited Flag btn ar sapekkhe
    const [visitedFlags, setVisitedFlags] = useState([])

    //1:event- handler (visitedCountries) ar
    const handleVisitedCountries = (country) =>{
        console.log('handle visited country clicked', country);    //btn click korle...country wise data gulu chole asbe

        //problem: 1
        // visitedCountries.push(country);//visitedCountries ar index=0, push oo kora but new data ta index=0 tei jacce,tai old/new data compare hocce na,tai update hocce na... //ai kaj korleo visitedCountries ar moddhe kono data push hocce na, coz ame array ar same ref ar moddhei data ke dicci...and tai old and new data ar moddhe compare kore new data update hocce naaa... tai useStage() ar value oo update hobe naa...array hocce non-primitive...tai same ref aa data add hole ara compare korte pare na...

        //solution: 1
        const newVisitedCountry = [...visitedCountries,country];
        setVisitedCountries(newVisitedCountry);  //setVisitedCountries(newVisitedCountry)---> ata korle new value ta kinto-->visitedCountries ar moddhei set hoice..
    }


    //2: event-handler
    const handleVisitedFlag = (flag) => {
       //akhn useState ar vitore value set korbo
       const newVisitedFlag = [...visitedFlags,flag];
       setVisitedFlags(newVisitedFlag);
    }


//----------------------------------------------data parent to child----(end)-----------


    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countries);

    return (
        // // Country.jsx(child-div) ar parent div-->Countries.jsx(ai khanei child-div ar count-number ar hisab thakbe/ hisab ar code thakbe)
        // parent function ar "parnet" "div"
        <div >       
            <h1>In the countries: {countries.length}</h1>
            <h2>Total Country Visited: {visitedCountries.length}</h2>
            <h2>Total Flags Visited: {visitedFlags.length}</h2>
            <ol>
                {/* loop */}
                {
                    visitedCountries.map(county => <li key={county.cca3.cca3} >{county.name.common}</li>)   //akhn web-page country ar name gulu oo add hobe..
                }
            </ol>
                
                <div className='visited-flag-container'>
                    {
                        //flag ar moddhe value ace,index num ace..jindex num diff thakbe...
                        visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)  //btn click korle flag gulu show korbe
                    }
                </div>

       
          <div className='countries'>
              {
                // Country.jsx(child-div) ar parent div-->Countries.jsx(ai khanei child-div ar count-number ar hisab thakbe/ hisab ar code thakbe)

                //<Country> ar maddhome "event-handler" keo pathai daoa jai.
                countries.map(country => <Country handleVisitedCountries={handleVisitedCountries} handleVisitedFlag={handleVisitedFlag} key={country.cca3.cca3} country={country}></Country>)
            }
          </div>
        </div>
    );
};

export default Countries;