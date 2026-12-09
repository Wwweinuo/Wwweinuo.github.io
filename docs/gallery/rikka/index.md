---
layout: page
pageClass: gallery-page
title: 六花头像画廊
description: 浏览小鸟游六花的战斗插画、动画头像与趣图，下载单张原图或整套作品。
---

<script setup>
import GalleryAlbum from '../GalleryAlbum.vue'
import { rikka } from '../albums'
</script>

<GalleryAlbum :album="rikka" />
