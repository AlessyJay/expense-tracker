import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Header = () => {
  return (
    <header className="w-full flex justify-between flex-col">
      <div className="flex flex-col">
        <Avatar className="size-14">
          <AvatarFallback className="text-xl bg-primary-foreground">
            TP
          </AvatarFallback>
        </Avatar>

        <div className="flex items-center">
          <h1 className="font-semibold text-red-300">Welcome</h1>
          <p className="font-semibold text-red-300">Tony</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
