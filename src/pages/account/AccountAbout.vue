<script setup></script>
<template>
    <article class="userPersonalInfo">
        <section class="userAvatar">
            <img src="" alt="" class="userAvatarImage" placeholder="">
            <a class="userAvatarSelector">Выберите изображение</a>
        </section>
        <section class="userProfileData">
            <div class="userProfileField">
                <h3>Имя пользователя</h3>
                <span>testUser1
                    <a>
                        <img src="../../assets/img/icons/edit_icon.png" alt="">
                    </a>
                </span>
            </div>
            <div class="userProfileField">
                <h3>Почта</h3>
                <span>ExampleMail@mail.com
                    <a>
                        <img src="../../assets/img/icons/edit_icon.png" alt="">
                    </a>
                </span>
            </div>
            <div class="userProfileField">
                <h3>Адрес доставки</h3>
                <span>str. test12 h.24 f.1
                    <a>
                        <img src="../../assets/img/icons/edit_icon.png" alt="">
                    </a>
                </span>
            </div>
        </section>
    </article>
</template>
<style scoped>
.userPersonalInfo {
    gap: 25px;
    width: 50%;
    display: flex;
    justify-content: space-around;
    padding: 50px;
    box-shadow: 1px 1px 2px 1px rgba(0, 0, 0, 0.25);
    min-height: 400px;
    a {
        cursor: pointer;
    }
}
.userProfileField {
    align-content: center;
    h3 {
        margin: 0;
        font-size: 16px;
    }
    span {
        font-size: 20px;
        color: forestgreen;
    }
    img {
        width: 20px;
        height: 20px;
        object-fit: contain;
        border-radius: 5px;
        transition: ease 0.2s;
    }
}
.userProfileField img:hover {
    transform: scale(1.1);
}
.userAvatar {
    height: auto;
    width: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 25px;
}
.userAvatarImage {
    overflow: hidden;
    width: 150px;
    height: 150px;
    background-color: aliceblue;
    border-radius: 100%;
    border: forestgreen 1px solid;
}

.userAvatarSelector {
    width: 200px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    background-color: forestgreen;
}
</style>