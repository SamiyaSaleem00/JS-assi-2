 let weather = prompt("Enter weather (Sunny, Rainy, Cloudy, Snowy, Stormy):");
    weather = weather ? weather.toLowerCase() : "sunny";

    const card = document.getElementById("weather-card");
    let bgImg = "", icon = "", text = "";
    let valid = true;

    switch(weather) {
      case "sunny":
        bgImg = "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1350&q=80')";
        icon = '<i class="fas fa-sun"></i>';
        text = "Sunny Day";
        break;
      case "rainy":
        bgImg = "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1350&q=80')";
        icon = '<i class="fas fa-cloud-showers-heavy"></i>';
        text = "Rainy Weather";
        break;
      case "cloudy":
        bgImg = "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1350&q=80')";
        icon = '<i class="fas fa-cloud"></i>';
        text = "Cloudy Sky";
        break;
      case "snowy":
        bgImg = "url('https://images.unsplash.com/photo-1635420280816-c0dc0ee8a7a7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')";
        icon = '<i class="fas fa-snowflake"></i>';
        text = "Snowy Weather";
        break;
      case "stormy":
        bgImg = "url('https://images.unsplash.com/photo-1600377927594-ceae8f8981a6?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')";
        icon = '<i class="fas fa-bolt"></i>';
        text = "Stormy Weather";
        break;
      default:
        valid = false;
    }

    if(valid) {
      document.body.style.backgroundImage = bgImg;
      card.innerHTML = `
        <div class="icon">${icon}</div>
        <h2>${text}</h2>
        <p>Today looks like ${text.toLowerCase()}!</p>
      `;
    } else {
      document.body.style.backgroundImage = "linear-gradient(135deg, #2c3e50, #000)";
      card.innerHTML = `
        <div class="error">404</div>
        <h2>Weather Not Found</h2>
        <p>The weather you searched is not available.</p>
      `;
    }
