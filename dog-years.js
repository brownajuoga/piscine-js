function dogYears(planet, age){
    let obperiod = 0;
    switch (planet){
        case "earth":
            obperiod = 1.0;
            break;
        case "mercury":
            obperiod = 0.2408467;
            break;
        case "venus":
            obperiod = 0.61519726;
            break;
        case "mars":
            obperiod = 1.8808158;
            break;
        case "jupiter":
            obperiod = 11.862615;
            break;
        case "saturn":
            obperiod = 29.447498;
            break
        case "uranus":
            obperiod = 84.016846;
            break;
        case "neptune":
            obperiod = 164.79132;
            break;
    }

    let result = age/((365.25 * 24 * 60 * 60) * obperiod) * 7;
    return Number(result.toFixed(2));
}