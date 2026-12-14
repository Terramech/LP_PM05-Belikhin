<script setup>
</script>
<template>
  <header>
    <section class="headerTitle">
      <img src="" alt="">
      <p>title</p>
    </section>
    <nav>
      <a href="">Главная</a>
      <a href="">Каталог</a>
      <a href="">Корзина</a>
    </nav>
    <p></p>
  </header>
  <main>

  </main>
  <footer>

  </footer>
</template>

<style scoped>
a {
  text-decoration: none;
}
header {
  padding: 0px 0px 0px 15px;
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: 60px;
  box-shadow: 0 0 5px 1px rgba(0, 0, 0, 0.25);
  align-items: center;
}
.headerTitle {
  display: flex;
    align-items: center;
    img {
      width: 40px;
      height: 40px;
    }
}
nav {
  display: flex;
  flex-direction: row;
  justify-self: center;
  justify-content: space-evenly;
  width: 100%;
  a {
    width: 120px;
    height: 35px;
    box-shadow: 0px 0px 2px 1px rgba(0, 0, 0, 0.25);
    border-radius: 4px;
    text-align: center;
    align-content: center;
  }
}
main {
  flex: 1 0 auto;
}
footer {
  width: 100%;
  height: 60px;
  box-shadow: 0px 0px 2px 0px rgba(0, 0, 0, 0.25);
}
</style>
