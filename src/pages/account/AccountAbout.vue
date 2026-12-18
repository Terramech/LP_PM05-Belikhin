<script setup></script>
<template>
    <article class="userPersonalInfo">
                <section class="userAvatar">
                    <img src="" alt="" class="userAvatarImage" placeholder="">
                    <a class="userAvatarSelector">+</a>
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
    padding: 50px;
    box-shadow: 1px 1px 2px 1px rgba(0, 0, 0, 0.25);
    min-height: 400px;
}
.userProfileField {
    align-content: center;
    h3 {
        margin: 0;
    }
    span {
        font-size: 32px;
    }
    img {
        width: 25px;
        height: 25px;
        object-fit: contain;
        border-radius: 5px;
    }
}
.userAvatar {
    height: 250px;
    width: 250px;
}
.userAvatarImage {
    overflow: hidden;
    width: 100%;
    height: 100%;
    background-color: aliceblue;
    border-radius: 100%;
    border: forestgreen 1px solid;
}

.userAvatarSelector {
    cursor: pointer;
    font-size: 40px;
    position: relative;
    translate: 180px -76px;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 70px;
    width: 70px;
    border-radius: 40%;
    background-color: forestgreen;
    color: white;
}
</style>