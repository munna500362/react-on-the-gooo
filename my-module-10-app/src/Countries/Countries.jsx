import React, { use } from 'react';
import Country from '../Country/Country';

const Countries = ({Countriespromise}) => {

    // console.log(Countriespromise)

    const CountriesValue = use(Countriespromise);
    const CountriesList = CountriesValue.countries
    // console.log(CountriesList)

    return (

        <div>
            <div>
                <h3>Here are the Total countries: {CountriesValue.countries.length}</h3>
            </div>
            <div>
                {
                   CountriesList.map((country => (
                   <Country key={country.ccn3.ccn3} 
                   country={country}>

                   </Country>)))

                }
            </div>
        </div>

        
    );
};

export default Countries;