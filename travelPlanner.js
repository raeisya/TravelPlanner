const countrySelect = {
  japan: "it is home to the world's highest density of vending machines",
  italy: " most UNESCO World Heritage Sites" ,
  brazil: "country's name comes from the brazilwood tree" 
};

export function country(nameInput){
  return countrySelect[nameInput];
}
