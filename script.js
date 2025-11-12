// global function gozashtam baraye dokme ha
function  ghahreman(btn) {
  $(btn).closest('li').fadeOut(200, function () {
    $(this).remove();           
  });
}
$(document).ready(function () {
  $(".aks-mode").on("click", function () {
    const currentSrc = $(this).attr("src");

    if (currentSrc === "assets/images/icon-sun.svg") {
      $(".body").addClass("light");
      $(this).attr("src", "assets/images/icon-moon.svg");
    } else {
      $(".body").removeClass("light");
      $(this).attr("src", "assets/images/icon-sun.svg");
    }
  });

  $.ajax({
    type: "get",
    url: "https://dummyjson.com/todos",
    dataType: "json",
    success: function (response) {
      const javab = response.todos;
      console.log(javab[1]);

      javab.forEach(function generator(x) {
        let value = "checked";
        if (x.completed === false) {
          value = "";
        }

        $(".todos").append(`
            
             <li class="card" draggable="true">
        <div class="cb-container">
          <input type="checkbox" class="cb-input" ${value}/>
          <span class="check"></span>
        </div>
        <p class="item">${x.todo}</p>
        <button class="clear dokme" onclick="ghahreman(this)">
          <img src="assets/images/icon-cross.svg" alt="Clear it" />
        </button>
      </li>
              `);
      });
    },
    error: function (error) {
      //  console.log(error);
    },
  });

  ///////////////////////////////////////////////////////////////////////////////////////////

  // add  kardan todo jadid
  let y = 152;
  $(".cb-container").click(function () {
    
    y++;
    let daryaft = $(".txt-input").val();

    let myobject = {
      completed: false,
      userId: y,
      todo: daryaft,
    };
    ferestande();
    function ferestande() {
      $.ajax({
        type: "POST",
        url: "https://dummyjson.com/todos/add",
        contentType: "application/json",
        data: JSON.stringify(myobject),
        success: function (response) {
          console.log("anjam shod");
          console.log(response);

        },
        error: function (error) {
          console.error("Error:", error);
        },
      });
    }
    let value2 = "checked";
    if (myobject.completed === false) {
      value2 = "";
    }
    $(".todos").append(`
            
             <li class="card" draggable="true">
        <div class="cb-container">
          <input type="checkbox" class="cb-input" ${value2}/>
          <span class="check"></span>
        </div>
        <p class="item">${myobject.todo}</p>
        <button class="clear" onclick="ghahreman(this)">
          <img src="assets/images/icon-cross.svg" alt="Clear it" />
        </button>
      </li>
              `);
    // $.ajax({
    //   type: "get",
    //   url: "https://dummyjson.com/todos/add",
    //   dataType: "json",
    //   success: function (response) {
    //     const lol = response.todos;
    //     console.log(javab[0]);

    //     lol.forEach(function generator(x) {
    //       let value = "checked";
    //       if (x.completed === false) {
    //         value = "";
    //       }

    //       $(".todos").append(`

    //          <li class="card" draggable="true">
    //     <div class="cb-container">
    //       <input type="checkbox" class="cb-input" ${value}/>
    //       <span class="check"></span>
    //     </div>
    //     <p class="item">${x.todo}</p>
    //     <button class="clear" onclick="ghahreman(this)">
    //       <img src="./assets/images/icon-cross.svg" alt="Clear it" />
    //     </button>
    //   </li>
    //           `);
    //     });
    //   },
    //   error: function (error) {
    //     //  console.log(error);
    //   },
    // });
  });

  //////////////////////////////////////////////////////////////////////////////////////////////
  /// talash baraye dorost kardan dokme pak  kardan

  // $(".dokme").on("click", function () {
  //   console.log("okeye");
    
  // });
  // $(".dokme").on("click", function () {
  //   console.log("okeye");
  //   $(this).closest("li").remove();
  // });
  // $(".dokme").click(function () {
  //   console.log("okeye");
  //   $(".dokme").closest("li").remove();
  // });
  ////////////////////////////////////////////////////////////////////////////////////////////**
  /// fix kardan filtering ha

  $("#active").click(function () {
    $(".todos").html("");
    $.ajax({
      type: "get",
      url: "https://dummyjson.com/todos",
      dataType: "json",
      success: function (response) {
        const javab = response.todos;
        console.log(javab[0]);

        javab.forEach(function generator(x) {
          value = "";
          if (x.completed === false) {
            
                     $(".todos").append(`

           <li class="card" draggable="true">
      <div class="cb-container">
        <input type="checkbox" class="cb-input" ${value}/>
        <span class="check"></span>
      </div>
      <p class="item">${x.todo}</p>
      <button class="clear dokme" onclick="ghahreman(this)">
        <img src="assets/images/icon-cross.svg" alt="Clear it" />
      </button>
    </li>
            `);
          }

          if (x.completed === true) {
                let value = "checked";
                     
          }
        });
      },
      error: function (error) {
        //  console.log(error);
      },
    });
  });

   $("#completed").click(function () {
    $(".todos").html("");
    $.ajax({
      type: "get",
      url: "https://dummyjson.com/todos",
      dataType: "json",
      success: function (response) {
        const javab = response.todos;
        console.log(javab[0]);

        javab.forEach(function generator(x) {
          value = "";
          if (x.completed === false) {
            

          }

          if (x.completed === true) {
                let value = "checked";
                                          $(".todos").append(`

           <li class="card" draggable="true">
      <div class="cb-container">
        <input type="checkbox" class="cb-input" ${value}/>
        <span class="check"></span>
      </div>
      <p class="item">${x.todo}</p>
      <button class="clear dokme" onclick="ghahreman(this)">
        <img src="assets/images/icon-cross.svg" alt="Clear it" />
      </button>
    </li>
            `);
          }
        });
      },
      error: function (error) {
        //  console.log(error);
      },
    });
  });

  $("#all").click(function () {
    $(".todos").html("");
   
  $.ajax({
    type: "get",
    url: "https://dummyjson.com/todos",
    dataType: "json",
    success: function (response) {
      const javab = response.todos;
      console.log(javab[1]);

      javab.forEach(function generator(x) {
        let value = "checked";
        if (x.completed === false) {
          value = "";
        }

        $(".todos").append(`
            
             <li class="card" draggable="true">
        <div class="cb-container">
          <input type="checkbox" class="cb-input" ${value}/>
          <span class="check"></span>
        </div>
        <p class="item">${x.todo}</p>
        <button class="clear dokme" onclick="ghahreman(this)">
          <img src="assets/images/icon-cross.svg" alt="Clear it" />
        </button>
      </li>
              `);
      });
    },
    error: function (error) {
      //  console.log(error);
    },
  });
    
  });
  










  /////////////////////////////////////////////////////////////////////////////////////////////
});


 
