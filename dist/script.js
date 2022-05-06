var image_link;


let element_list = document.getElementById('list');
let new_img = document.createElement('img');
new_img.setAttribute("src", 'https://i.ibb.co/WKYsT4h/seasons.jpg');
image_link = '';

element_list.appendChild(new_img);


document.getElementById('next').addEventListener('click', (event) => {
  if (image_link == '') {
    image_link = 'link2';
  }
  let element_list2 = document.getElementById('list');
  if (image_link == 'link2') {
    element_list2.replaceChildren();
    let new_img2 = document.createElement('img');
    new_img2.setAttribute("src", 'https://i.ibb.co/r4rrBQS/snow.jpg');
    image_link = 'link3';

    element_list2.appendChild(new_img2);
  } else if (image_link == 'link3') {
    element_list2.replaceChildren();
    let new_img3 = document.createElement('img');
    new_img3.setAttribute("src", 'https://i.ibb.co/ZGpzY47/spring.jpg');
    image_link = 'link4';

    element_list2.appendChild(new_img3);
  } else if (image_link == 'link4') {
    element_list2.replaceChildren();
    let new_img4 = document.createElement('img');
    new_img4.setAttribute("src", 'https://i.ibb.co/WVRtzRL/summer.jpg');
    image_link = 'link5';

    element_list2.appendChild(new_img4);
  } else if (image_link == 'link5') {
    element_list2.replaceChildren();
    let new_img5 = document.createElement('img');
    new_img5.setAttribute("src", 'https://i.ibb.co/zhBdcTT/atumn.jpg');
    image_link = 'link';

    element_list2.appendChild(new_img5);
  } else {
    element_list2.replaceChildren();
    let new_img6 = document.createElement('img');
    new_img6.setAttribute("src", 'https://i.ibb.co/WKYsT4h/seasons.jpg');
    image_link = 'link2';

    element_list2.appendChild(new_img6);
  }

});

document.getElementById('prev').addEventListener('click', (event) => {
  if (image_link == '') {
    image_link = 'link5';
  }
  let element_list3 = document.getElementById('list');
  if (image_link == 'link2') {
    element_list3.replaceChildren();
    let new_img7 = document.createElement('img');
    new_img7.setAttribute("src", 'https://i.ibb.co/r4rrBQS/snow.jpg');
    image_link = 'link';

    element_list3.appendChild(new_img7);
  } else if (image_link == 'link3') {
    element_list3.replaceChildren();
    let new_img8 = document.createElement('img');
    new_img8.setAttribute("src", 'https://i.ibb.co/ZGpzY47/spring.jpg');
    image_link = 'link2';

    element_list3.appendChild(new_img8);
  } else if (image_link == 'link4') {
    element_list3.replaceChildren();
    let new_img9 = document.createElement('img');
    new_img9.setAttribute("src", 'https://i.ibb.co/WVRtzRL/summer.jpg');
    image_link = 'link3';

    element_list3.appendChild(new_img9);
  } else if (image_link == 'link5') {
    element_list3.replaceChildren();
    let new_img10 = document.createElement('img');
    new_img10.setAttribute("src", 'https://i.ibb.co/zhBdcTT/atumn.jpg');
    image_link = 'link4';

    element_list3.appendChild(new_img10);
  } else {
    element_list3.replaceChildren();
    let new_img11 = document.createElement('img');
    new_img11.setAttribute("src", 'https://i.ibb.co/WKYsT4h/seasons.jpg');
    image_link = 'link5';

    element_list3.appendChild(new_img11);
  }

});