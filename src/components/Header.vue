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
            <a href="" class="headerNavBtn">Корзина</a>
            </nav>
            <div class="headerSearchBlock">
                <input type="text">
            </div>
            <div class="headerCartBlock">
                <a href="">
                    <img src="../assets/img/icons/cartIcon.webp" alt="">
                    <p>Корзина</p>
                </a>
            </div>
            <section class="headerUserDependant">
                <div class="headerGuest">
                    <button class="headerLoginBtn">Вход</button>
                    <button class="headerRegisterBtn">Регистрация</button>
                </div>
                <div class="headerRegisteredUser">
                    <button class="headerPersonalRedirect"></button>
                    <button class="headerLogoutBtn"></button>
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
    width: 4%;
    justify-content: space-evenly;
    display: flex;
    align-items: center;
    img {
      width: 60px;
      height: 60px;
    }
    p {
        color: forestgreen;
        font-weight: 600;
        font-size: large;
    }
}
nav {
  display: flex;
  flex-direction: row;
  justify-self: center;
  justify-content: center;
  width: 25%;
  height: 100%;
  .headerNavBtn {
    width: 100px;
    height: 100%;
    border-radius: 4px;
    text-align: center;
    align-content: center;
  }
  .headerNavBtn:hover {
    background:linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1));
  }
}
.headerSearchBlock {
    width: 20%;
    input {
        min-width: 200px;
        width: 100%;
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
        width: 120px;
    }

}
.headerUserDependant {
    height: 100%;
    align-content: center;
    .headerGuest {
        display: flex;
        gap: 10px;
        width: 100%;
        button {
            border: none;
            background-color: white;
            width: 100px;
            height: 40px;
            border-radius: 5px;
        }
    }
    .headerRegisteredUser {
        display: none;
    }
}

</style>