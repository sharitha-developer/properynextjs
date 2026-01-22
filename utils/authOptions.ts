import type { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import connectDB from "@/config/database";
import User from "@/models/User";

export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECREAT!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  callbacks: {
    //invoked on successful sign in
    async signIn({ profile }) {
        console.log(profile);
      // connect to db
      await connectDB();

      // check user exists
      const userExists = await User.findOne({email: profile?.email});
      // if not create a user
      if(!userExists){
        // Truncate username if too long
        const username = profile?.name?.slice(0, 20);
        const image = profile?.picture || (profile as any)?.image || "";
        await User.create({
            email: profile?.email,
            username: username,
            image,
          
        })
      }

      // Return true to allow sign in
      return true;
    },
    //Session callback function that modifies the session object
    async session({ session }) {
      // 1. Get user from db
      const user = await User.findOne({email: session?.user?.email}) 
      //2. Assign user id from the session
      session.user.id = user?._id?.toString();
      // 3. Return session
      return session;
    },
  },
};
