<template>
  <nav>
    <NuxtLink to="/">Active</NuxtLink>
    <NuxtLink to="/due">Due</NuxtLink>
    <NuxtLink to="/completed">Completed</NuxtLink>
  </nav>
</template>

<style scoped>
nav {
  margin-bottom: 10px;
}

nav a {
  font-size: 20pt;
  color: gray;
  text-decoration: none;
  margin-right: 15px;
}

nav .router-link-active {
  color: black;
}
</style>