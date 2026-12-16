<script setup></script>
<template>
    <header>
        <section class="headerContent">
            <section class="headerTitleBlock">
            <img src="../assets/img/icons/icon.webp" alt="">
            <p>Караван</p>
            </section>
            <nav>
            <a href="" class="headerNavBtn">Главная</a>
            <a href="" class="headerNavBtn">Каталог</a>
            </nav>
            <div class="headerSearchBlock">
                <img src="../assets/img/icons/searchIcon.png" alt="">
                <input type="text">
            </div>
            <div class="headerCartBlock">
                <a href="">
                    <img src="../assets/img/icons/cartIcon.webp" alt="">
                </a>
            </div>
            <section class="headerUserDependant">
                <div class="headerGuest">
                    <button class="headerLoginBtn">Вход</button>
                </div>
                <div class="headerRegisteredUser">
                    <button class="headerPersonalRedirectBtn headerNavBtn">Личный кабинет</button>
                    <button class="headerLogoutBtn headerNavBtn">Выход</button>
                </div>
            </section>
        </section>
    </header>
</template>
<style scoped>
header {
    width: 100%;
    height: 60px;
    box-shadow: 0 0 2px 0px rgba(0, 0, 0, 0.25);
}
.headerContent {
    width: 98%;
    height: 100%;
    display: flex;
    justify-self: center;
    justify-content: space-between;
    align-items: center;
}
.headerTitleBlock {
    width: 5%;
    justify-content: space-evenly;
    display: flex;
    align-items: center;
    img {
      width: 80px;
      height: 60px;
    }
    p {
        color: forestgreen;
        font-weight: 600;
        font-size: x-large;
    }
}
nav {
  display: flex;
  flex-direction: row;
  justify-self: center;
  justify-content: center;
  width: 10%;
  height: 100%;
}
.headerNavBtn {
    cursor: pointer;
    width: 120px;
    height: 100%;
    border-radius: 4px;
    text-align: center;
    align-content: center;
    background-color: white;
    border: none;
}
.headerNavBtn:hover {
    background:linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1));
}
.headerSearchBlock {
    width: 25%;
    display: flex;
    align-items: center;
    gap: 10px;
    img {
        height: 25px;
        width: 25px;
        filter: opacity(0.3);
    }
    input {
        min-width: 200px;
        width: 100%;
        height: 35px;
        border-radius: 10px;
        border: none;
        background-color: rgb(245, 245, 245);
    }
}
.headerCartBlock {
    height: 100%;
    a {
        border-radius: 5px;
        height: 100%;
        img {
            width: 20px;
            height: 20px;
        }
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
        align-items: center;
        width: 60px;
    }
}
.headerCartBlock:hover {
    background: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1));
}
.headerUserDependant {
    width: 160px;
    height: 100%;
    align-content: center;
}
.headerGuest {
    display: flex;
    display: none;
    height: 100%;
    width: 166px;
    justify-content: center;
    justify-content: space-evenly;
}
.headerLoginBtn {
    background-color: green;
    height: 80%;
    width: 100px;
    color: white;
    align-self: center;
    border: none;
    border-radius: 5px;

}
.headerRegisteredUser {
    display: flex;
    height: 100%;
    gap: 10px;
    width: 166px;
    justify-content: center;
    justify-content: space-evenly;
}

</style>