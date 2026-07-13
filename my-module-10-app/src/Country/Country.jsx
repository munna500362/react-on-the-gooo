import React, { useState } from 'react';
import './Country.css'

const Country = ({country, TotalVisitedCountry}) => {

    // console.log(TotalVisitedCountry)
    const [visited, setvisited] = useState(false)
    const handlecountry = () =>{
        // console.log("Visit")
        if(visited){
            setvisited(false)
        }
        else{
            setvisited(true)
        }

        TotalVisitedCountry(country)
    }
    // console.log(country.population.population)
    return (
        <div className={`country ${visited ? "country-viewed" : ""}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <p> Country Name: {country.name.common}</p>
            
            <p> Population: {country.population.population} & {country.population.population> 300000?"Big Country": "Small Country"}</p>
            <p>continents : {country.continents.continents}</p>
            <button className="CountryButton" onClick={handlecountry}>
                 {visited ? "Visited" : "Not Visited"} 
            </button>
        </div>
    );
};

export default Country;