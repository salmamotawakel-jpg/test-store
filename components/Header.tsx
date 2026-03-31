




// components/header/TopHeader.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Container from "./Container";
import { ClerkLoaded, SignedIn, UserButton } from "@clerk/nextjs";
import { auth, currentUser, } from "@clerk/nextjs/server";
import SignIn from "./SignIn";
import MobileMenu from "./MobileMenu";
import { getMyOrders } from "@/sanity/queries";


 const Header = async () => {
  const user = await currentUser();
  const { userId } = await auth();
  let orders = null;
  if (userId) {
    orders = await getMyOrders(userId);
  }

  
    return (
    <header className="sticky top-0 z-50  bg-white border-b  bg-white/70 backdrop-blur-md">
              <Container className="flex  items-center justify-between text-lightColor">
      <div className="container flex h-14 items-center justify-between m-4">
        
        

        
        
        <MobileMenu />

         <ClerkLoaded>
            <SignedIn>
              <UserButton />
            </SignedIn>
            {!user && <SignIn />}
        </ClerkLoaded>


        <SearchBar />
        <Logo />
         
      </div>
      </Container>
    </header>
    );
    };


export default  Header;