import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowRight } from "lucide-react";

export function WelcomeCard() {
  return (
    <Card className="bg-gradient-to-r from-primary/90 to-primary overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-primary-foreground">
              Welcome Back !
            </h3>
            <p className="text-primary-foreground/80 text-sm">
              Skote Dashboard
            </p>
          </div>
          <div className="relative">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='80' viewBox='0 0 120 80'%3E%3Cpath fill='%23ffffff' opacity='0.1' d='M20,40 L40,20 L60,40 L80,20 L100,40'/%3E%3Ccircle cx='85' cy='25' r='8' fill='%23ffffff' opacity='0.2'/%3E%3Crect x='50' y='50' width='30' height='20' rx='2' fill='%23ffffff' opacity='0.2'/%3E%3C/svg%3E" 
              alt="decoration" 
              className="w-32 h-20"
            />
          </div>
        </div>
        
        <div className="mt-6 flex items-center gap-4">
          <Avatar className="h-16 w-16 border-4 border-white/20">
            <AvatarImage src="/placeholder-user.jpg" />
            <AvatarFallback className="bg-white text-primary font-semibold text-lg">
              HP
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary-foreground">125</p>
              <p className="text-xs text-primary-foreground/70">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary-foreground">$1245</p>
              <p className="text-xs text-primary-foreground/70">Revenue</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-primary-foreground font-semibold">Henry Price</p>
            <p className="text-primary-foreground/70 text-sm">UI/UX Designer</p>
          </div>
          <Button size="sm" variant="secondary">
            View Profile <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
