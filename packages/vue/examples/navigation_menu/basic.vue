<script setup lang="ts">
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink,
  NavigationMenuList, NavigationMenuTrigger,
} from "@wabikit/vue"
</script>

<template>
  <NavigationMenu aria-label="Main">
    <NavigationMenuList>
      <NavigationMenuItem value="products">
        <NavigationMenuTrigger value="products">Products</NavigationMenuTrigger>
        <NavigationMenuContent value="products">
          <NavigationMenuLink value="products" href="#">Editor</NavigationMenuLink>
          <NavigationMenuLink value="products" href="#">Calendar</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem value="company">
        <NavigationMenuTrigger value="company">Company</NavigationMenuTrigger>
        <NavigationMenuContent value="company">
          <NavigationMenuLink value="company" href="#">About us</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
