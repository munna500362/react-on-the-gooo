import React, { useState } from 'react';
import './Country.css'

const Country = ({country, visitorCountriesfunction}) => {

            const [Viewed, Setviewed] = useState(false)

    const countryBtnHandler = () =>{
        // Setviewed (true)
        // if(Viewed){
        //     Setviewed(false)
        // }
        // else{
        //     Setviewed(true)
        // }

        Setviewed(!Viewed)
        visitorCountriesfunction(country)
    }
    
    // console.log(country.ccn3.ccn3)
    return (
        <div className={`country ${Viewed ? 'country-viewed' : 'Not viewed'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />   
            <h2>Name: {country.name.common}</h2> 
            <p>Population : {country.population.population}</p>
            <p>Area : {country.area.area} || {country.area.area > 30000 ? "Big Country" : "Small Country"}</p>
            <button className='country-button' onClick={countryBtnHandler}>
                {Viewed ? "Visited" : "Not Visited"}
            </button>

        </div>
    );
};

export default Country;

