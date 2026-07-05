import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const countries = ({CountriesPromise}) => {
   const  countriesData = use(CountriesPromise)
   const countries = countriesData.countries
   
   const [visitedCountries, SetvisitedCountries] = useState([])

   const visitorCountriesfunction = (country) =>{
    // console.log("This is okay.")
   
    // console.log(visitedCountries)]
    const visitedCountriesValues = [...visitedCountries,country]

        SetvisitedCountries([visitedCountriesValues])
   }
   // console.log(countries[0])
    return (
        <div >
            <h1>Hi guys. Welcome back to me...!</h1>
            <h2>Total countries : {countries.length}</h2>
            <h3>Visited Countries : {SetvisitedCountries}</h3>

            <div className="countries-name">
                {
                countries.map(country => <Country 
                    country = {country} 
                    key = {country.ccn3.ccn3}
                    visitorCountriesfunction = {visitorCountriesfunction}
                
                >
                    
                </Country>)
                }
            </div>
            
        </div>
    );
};

export default countries;