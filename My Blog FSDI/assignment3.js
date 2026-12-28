function checkDelivery(total){

 if(total >= 30){
          console.log(`Order total: $${total} — Free delivery!`);

 }else{
           console.log(`Order total: $${total} — Delivery fee applies.`);
 }

}

checkDelivery(35);
checkDelivery(22);
checkDelivery(30);

// === Part 2 ===
 function getMenuType(hour){
    if(hour >= 7 && hour <= 11){
        console.log(`Hour ${hour} → Breakfast menu`);
    }else if(hour >= 12 && hour <= 16){
        console.log(`Hour ${hour} → Lunch menu`);
    }else if(hour >17 && hour <22){
        console.log(`Hour ${hour} → Dinner menu`);
    }else{
        console.log(`Hour ${hour} → We are closed`);
    }
 }

getMenuType(8);
getMenuType(13);
getMenuType(19);
getMenuType(2);