let images=[
        "https://amsterdamian.com/wp-content/uploads/2021/03/tulips-7jpg_s.jpg",
        "https://www.sarahstours.com/wp-content/uploads/2019/10/Tulips-Tour-Amsterdam-Sarah-Tour.jpeg",
        "https://clinkhostels.com/wp-content/uploads/2023/10/Flowers.webp"
      ];
        var index = 0;
        let img=document.getElementById("img");
        let nextbtn = document.getElementById("next");
        let prevebtn = document.getElementById("prev");
        function nextImage() {
            if (index < images.length-1) {
                index++; // go back to first image
                img.src=images[index];
            }
            updatebtn();
        }

        function prevImage() {
            if (index > 0) {
                index--;
                img.src = images[index]; // go to last image
            }
            updatebtn();
        }
        //nextbtn.style.color = "red";
        function updatebtn()
        {
            prevebtn.disabled = index===0;
            nextbtn.disabled = index===images.length-1;
        }