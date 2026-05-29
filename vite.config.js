import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Revolico Brazil",
        short_name: "RevoBraz",
        description:
          "Revolico Brazil es una aplicacion de clasificados en linea que conecta clientes y vendedores y proveedores de servicios en Brazil. Con una amplia gama de categorias, desde automoviles hasta bienes raices, Revolico Brazil facilita la compra y venta de productos y servicios en todo el pais.",
        theme_color: "#000000",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/icon1.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icon2.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
