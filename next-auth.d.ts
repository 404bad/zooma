declare module "next-auth" {
  interface Session {
    user: {
      user: {
        id: string;
      } & DeafaultSession["user"];
    };
  }
}
