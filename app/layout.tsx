import type { Metadata } from "next";
import { ChakraProvider } from '@chakra-ui/react';

export const metadata: Metadata = {
  title: "School System",
  description: "Sistema de gestión escolar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ChakraProvider>
          {children}
        </ChakraProvider>
      </body>
    </html>
  );
}