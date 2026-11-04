<script setup>
import BottomNav from '@/components/icons/BottomNav.vue';
import LeftNav from '@/components/icons/LeftNav.vue';
import TopNav from '@/components/icons/TopNav.vue';


</script>

<template>
    <section class="container">

        <header>
            <router-link :to=" { name: 'home' }">
                <img src="@/assets/files/historyHeader.gif" alt="HUMIS Project">
            </router-link>
            
            <!-- <a href="index.html">
                <img src="@/assets/files/historyHeader.gif" alt="HUMIS Project">
            </a> -->

            <img src="@/assets/files/histBooks01.jpg" alt="Books on table">
        </header>

        <section class="middle">

            <div class="left-side">
                <!-- <nav class="left-nav">
                    <a class="active" href="about-us.html">About Us</a>
                    <a href="faculty-staff.html">Faculty &amp; Staff</a>
                    <a href="#">Undergradute Students</a>
                    <a href="#">Graduate Students</a>
                    <a href="courses-syllabi.html">Courses &amp; Syllabi</a>
                    <a href="news-announcements.html">News &amp; Announcements</a>
                    <a href="#">Friends &amp; Alumni</a>
                    <a href="contact-us.html">Contact Us</a>
                </nav> -->
                
                <left-nav></left-nav>

                <div class="login-links">
                    <img src="@/assets/files/login-humis.gif" alt="Log In to HUMIS">
                    <img src="@/assets/files/login-cis.gif" alt="Log In to CIS">
                </div>
            </div>

            <section class="inner">

                <nav class="drop-down-menu">
                    Navigate:
                    <label for="major-navigation">
                        <select name="major-navigation" id="major-navigation">
                            <option value="">About Us</option>
                            <option value="">Faculty &amp; Staff</option>
                            <option value="">Undergraduate Students</option>
                            <option value="">Graduate Students</option>
                            <option value="">Courses &amp; Syllabi</option>
                            <option value="">News &amp; Announcements</option>
                            <option value="">Friends &amp; Alumni</option>
                            <option value="">Contact Us</option>
                        </select>
                    </label>
                </nav>

                <!-- <nav class="minor top">
                    <a href="#">Campus Directory</a>
                    <a href="#">Department Calendar</a>
                    <a href="contact-us.html">Contact Us</a>

                    <a href="#">
                        <img src="@/assets/files/u_small.gif" alt="U of U logo" />
                    </a>
                </nav> -->

                <top-nav></top-nav>

                <main>
                    <slot></slot>
                </main>

                <!-- <nav class="minor bottom">
                    <a href="#">Disclaimer</a>
                    <a href="#">Text Only</a>
                    <a href="#">Webmaster</a>
                </nav> -->

                <bottom-nav></bottom-nav>

            </section>
        </section>

        <footer>
            380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
        </footer>
    </section>
</template>

<style scoped>
section.container {
    background-color: white;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;

    header {
        img {
            width: 100%;
            display: block;
        }
    }

    section.middle {
        height: 100%;
        width: 100%;
        /* border: 5px dotted red; */

        div.left-side {
            display: none;
            border-right: 2px solid var(--engDeptLightGreen);
        }

        section.inner {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            /* padding: 20px; */
            height: 100%;
            width: 100%;

            nav.drop-down-menu {
                display: flex;
                gap: 20px;
                justify-content: center;
                background-color: var(--engDeptLightGreen);
                padding: 20px 10px;
                order: -1;

                label {
                    display: flex;

                    select {
                        width: 100%;
                    }
                }
            }

            nav.minor {
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 10px;

                a {
                    color: #000;
                    border-right: 1px solid black;
                    padding-right: 5px;
                    margin-right: 5px;
                    text-decoration: none;
                    /* text-align: right; */

                    &:hover {
                        text-decoration: underline;
                    }

                    img {
                        vertical-align: middle;
                    }

                    &:last-of-type {
                        border-right: none;
                    }

                    &.active {
                        font-weight: bold;
                    }
                }

                &.top {
                    text-transform: uppercase;
                    margin: 8px;
                    order: -2;
                }

                &.bottom {
                    text-transform: lowercase;
                    margin-bottom: 8px;
                }

                &.red {
                    a {
                        color: var(--redAccent);
                        border-right: 1px solid var(--redAccent);

                        &:last-of-type {
                            border-right: none;
                        }
                    }
                }
            }

            main.divided {
                display: flex;
                width: auto;
                flex-direction: column;

                div.main-left {
                    display: flex;
                    flex-direction: column;
                    border-bottom: 2px dotted black;
                    padding-bottom: 20px;
                    margin-bottom: 20px;

                    div.left-menu {
                        display: flex;
                        flex-direction: column;

                        a {
                            display: block;
                            text-decoration: none;
                            color: black;
                            padding-bottom: 5px;
                            font-size: 0.85rem;

                            &.active {
                                font-weight: 800;
                            }

                            &:hover {
                                text-decoration: underline;
                            }
                        }
                    }

                    div.left-content {
                        display: none;
                    }
                }

                div.main-right {
                    a {
                        text-decoration: none;
                        display: block;

                        &.calendar {
                            display: flex;
                            gap: 15px;
                            align-items: center;
                            margin-bottom: 15px;


                            h5 {
                                display: inline;
                                vertical-align: middle;
                                margin: 0px;

                            }

                            img.logo {
                                width: 30px;
                                height: 30px;
                                display: block;
                            }
                        }

                        &:hover {
                            text-decoration: underline;
                        }
                    }

                    div.horizontal {
                        display: flex;
                        flex-direction: column-reverse;

                        img {
                            width: 100%;
                            height: 80px;
                            object-fit: cover;
                            margin-bottom: 20px;
                            border-radius: 10px;
                        }
                    }
                }

                div.list {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    margin-top: 15px;
                }
            }

            main {
                padding: 20px;
            }
        }
    }

    footer {
        background-color: var(--engDeptGreen);
        text-align: center;
        color: white;
        font-size: 10px;
        padding: 10px 0;
    }


    /* overrides */
    @media screen and (width >=600px) {
        section.middle {
            display: flex;
            width: 100%;

            div.left-side {
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                width: 30%;
                background-color: var(--grayLight);
                padding-bottom: 20px;

                /* nav.left-nav {
                    margin: 20px 20px 0;

                    a {
                        display: block;
                        text-transform: uppercase;
                        font-size: 11px;
                        color: black;
                        border-bottom: 2px solid var(--engDeptGreen);
                        text-decoration: none;
                        padding: 10px 0 10px 10px;

                        &:hover {
                            background-color: var(--engDeptGreen);
                            color: #fff;
                            text-decoration: underline;
                        }

                        &.active {
                            font-weight: 800;
                        }
                    }
                } */

                div.login-links {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 10px;

                }
            }

            section.inner {
                display: flex;
                width: 100%;

                nav.drop-down-menu {
                    display: none;
                }

                nav.minor {
                    justify-content: right;

                    &.red {
                        justify-content: left;
                        padding-bottom: 10px;
                        border-bottom: 5px solid black;
                    }
                }

                main.divided {
                    flex-direction: row;
                    width: calc(100% - 40px);

                    div.main-left {
                        justify-content: space-between;
                        border-bottom: 0px;
                        margin-bottom: 0px;
                        padding-bottom: 0px;
                        border-right: 2px dotted black;
                        padding-right: 20px;
                        width: 35%;

                        div.left-menu {
                            width: 100%;

                            a {
                                display: block;
                            }
                        }

                        div.left-content {
                            display: block
                        }
                    }

                    div.main-right {
                        width: 70%;
                        padding-left: 20px;

                        div.horizontal {
                            flex-direction: row;
                            justify-content: space-between;
                            align-items: center;

                            img {
                                width: 80px;
                                aspect-ratio: 1;
                                margin-bottom: 0px;
                                margin-left: 15px;
                            }
                        }
                    }
                }

                main {
                    min-height: 500px;
                }
            }
        }
    }
}
</style>
