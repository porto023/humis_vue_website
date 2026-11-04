<script setup>
import BottomNav from '@/components/icons/BottomNav.vue';
import LeftNav from '@/components/icons/LeftNav.vue';
import TopNav from '@/components/icons/TopNav.vue';


</script>

<template>
<section class="container">

    <header>
        <img src="@/assets/files/historyHome.gif" alt="U of U History Department Logo">
        <img src="@/assets/files/histHomepic.jpg" alt="Shelf of books">
    </header>

    <section class="middle">
        <!-- <nav>
            <a href="#">Campus Directory</a>
            <a href="#">Department Calendar</a>
            <a href="contact-us.html">Contact Us</a>

            <a href="#">
                <img src="@/assets/files/u_small.gif" alt="U of U logo"/>
            </a>
        </nav> -->


        <TopNav></TopNav>

        <nav class="drop-down-menu">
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

        <div class="green-box">
            <aside class="left-side">
                <!-- <nav class="left-nav">
                    <a href="about-us.html">About Us</a>
                    <a href="faculty-staff.html">Faculty &amp; Staff</a>
                    <a href="#">Undergradute Students</a>
                    <a href="#">Graduate Students</a>
                    <a href="courses-syllabi.html">Courses &amp; Syllabi</a>
                    <a href="news-announcements.html">News &amp; Announcements</a>
                    <a href="#">Friends &amp; Alumni</a>
                    <a href="contact-us.html">Contact Us</a>
                </nav> -->
                <LeftNav></LeftNav>
            </aside>
            <main>
                <img src="@/assets/files/women_w_pottery.jpg" alt="Women with pottery">
                
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed aliquet tellus ac libero vehicula, at convallis tortor aliquam. Pellentesque non imperdiet nulla. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla facilisi. Aenean in diam nec quam mollis egestas. Fusce ex nulla, vestibulum sit amet lacinia sit amet, ultrices nec dui. Suspendisse accumsan convallis ante, a varius felis pharetra nec. Morbi et bibendum nibh.
                </p>

                <p>
                    Morbi id arcu pulvinar, feugiat odio id, vulputate elit. In ut magna nisi. Quisque vel fermentum ex, et tempus turpis. Ut sodales elit et dolor pulvinar, sit amet hendrerit est efficitur. Nam diam erat, tincidunt ut sodales lacinia, elementum sit amet tellus. Sed et dictum ligula. Sed placerat eros at mattis ultricies. Proin varius malesuada urna, non dictum nibh porta quis. Morbi bibendum aliquet sem, at dignissim tortor sagittis non. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
                </p>

                <p>
                    Morbi elementum vel risus nec mattis. Quisque enim purus, tristique eget urna eu, aliquet tincidunt erat. Donec vestibulum ac velit ut volutpat. Pellentesque congue, nunc vel faucibus aliquam, augue est vehicula mi, vel tincidunt ligula erat et metus. Ut a mauris in urna finibus fermentum vitae quis tortor. Donec elementum orci vitae libero feugiat ultrices. Ut ut turpis fermentum, ullamcorper quam et, scelerisque velit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam tempus justo vel laoreet iaculis.
                </p>
                <p>
                    Ut sed eros quam. Proin id dui pharetra, auctor tellus vitae, volutpat sapien. Suspendisse quis fringilla erat, eu hendrerit leo. Donec eu tristique diam. Morbi feugiat ligula sit amet ex pretium congue. Sed suscipit dolor in ligula semper, nec rutrum ex vestibulum. Suspendisse sit amet facilisis sem. Vivamus varius, ante eu volutpat euismod, sem risus vestibulum sapien, vel varius odio justo et arcu. In vulputate, ligula non malesuada dignissim, quam felis elementum arcu, ullamcorper accumsan sem ante et dolor. Donec lobortis aliquet lacus, ac aliquam orci iaculis sed. Vivamus sed lacus et velit tempus mollis. Nullam et sollicitudin lectus.
                </p>
            </main>    
            
            <div style="clear: both;"></div>
        </div>

        <BottomNav></BottomNav>
    </section>

    <footer>
        380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

</section>
</template>

<style scoped>
section.container {

        header {
            img {
                display: block;
                width: 100%;
            }
        }
    
        section.middle {
            padding: 10px;
            min-height: 500px;
            background-image: url('@/assets/files/uofu_medallion_rt.gif');
            background-repeat: no-repeat;
            background-position: bottom right;
            
            /* > nav {
                text-align: center;
                font-size: 10px;
                text-transform: uppercase;

                a {
                    color: #000;
                    border-right: 1px solid black;
                    padding-right: 5px;
                    margin-right: 5px;
                    text-decoration: none;
                    
                    &:hover {
                        text-decoration: underline;
                    }

                    img {
                        vertical-align: middle;
                    }

                    &:last-of-type {
                        border-right: none;
                    }
                }

                &.drop-down-menu {
                    border: 1px solid black;
                    margin-top: 10px;

                    select {
                        width: 100%;
                    }
                }

                &.bottom {
                    text-transform: lowercase;
                }
            } */
        }

        div.green-box {
            min-height: 400px;
            background-color: var(--engDeptLightGreen);
            padding: 10px;
            margin: 10px 0 100px;
            border-radius: 10px;

            aside {
                &.left-side {
                    display: none;
                }
            }
            
            main {
                background-color: white;
                padding: 10px;

                img {
                    width: 100%;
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

        
        /* tablet and up overrides */
        @media screen and (width > 600px) {
            
            /* breakpoint */
            /* border: 10px solid yellow; */

            section.middle {
                > nav { /* nav child */
                    /* text-align: right; override propery */

                    &.drop-down-menu {
                        display: none;
                    }
                }

                div.green-box {
                    padding: 20px 30px;

                    aside {
                        &.left-side {
                            display: block;
                            float: left;
                            width: 30%;

                            /* nav {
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

                                }
                            } */
                        }
                    }

                    main {
                        float: right;
                        width: 60%;
                    }
                }
            }
        }
    }
</style>