var firebaseConfig = {
    apiKey: "AIzaSyDy2_2878PTXFtGFZ1_eLcpKlIN9svESNU",
    authDomain: "kwitter-7f7a3.firebaseapp.com",
    databaseURL: "https://kwitter-7f7a3-default-rtdb.firebaseio.com",
    projectId: "kwitter-7f7a3",
    storageBucket: "kwitter-7f7a3.firebasestorage.app",
    messagingSenderId: "806607755021",
    appId: "1:806607755021:web:1d7e2dfb2002bd1db3c244",
    measurementId: "G-98JE25H3LF"
};
firebase.initializeApp(firebaseConfig);

user_name=localStorage.getItem("user_name");
document.getElementbyID(user_name).innerHTML ="Welcome" + user_name + "!"

function addRoom() {
    room_name = document.getElementbyID("room_name").value;


firebase.database().ref("/").child(room_name).update({
purpose: "adding room name"

});
localStorage.setItem("room_name",room_name);

window.location="kwitterpage.html";
}

function getData() 
{firebase.database().ref("/").on('value', function(snapshot)
 {
    document.getElementbyId("output").innerHTML = "";
    snapshot.forEach(function(childSnapshot) {childKey = childSnapshot.key;
        Room_names = childKey;
 console.log(Room_names);
 row="<div class=room_name id=" + Room_names + "onclick='redirectToRoomName(this.id)'>#" +
 Room_names + "</div> <hr>"
 document.getElementBYId("output").innerHTML += row
    });});}
getData();

function redirectToRoomName(name) 
{
    console.log(name);

    localStorage.setItem("room_name", name);     

    window.location = "kwitterpage.html";
}

function logout() {
    localStorage.removeItem("user_name")
    localStorage.removeItem("room_name")
    window.location = "index.html";
}
