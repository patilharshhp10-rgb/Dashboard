import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Instagram, ArrowRight } from "lucide-react";

const socialData = [
  { 
    name: "Facebook", 
    icon: Facebook, 
    sales: "125 sales",
    color: "text-[#3b5998]",
    bgColor: "bg-[#3b5998]/10"
  },
  { 
    name: "Twitter", 
    icon: Twitter, 
    sales: "112 sales",
    color: "text-[#1DA1F2]",
    bgColor: "bg-[#1DA1F2]/10"
  },
  { 
    name: "Instagram", 
    icon: Instagram, 
    sales: "104 sales",
    color: "text-[#E1306C]",
    bgColor: "bg-[#E1306C]/10"
  },
];

export function SocialSourceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Social Source</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Facebook className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold">Facebook - 125 sales</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus tincidunt.
              </p>
            </div>
            <Button variant="link" className="text-primary">
              Learn more <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          {socialData.map((social) => (
            <div key={social.name} className="flex flex-col items-center text-center space-y-2">
              <div className={`w-12 h-12 rounded-full ${social.bgColor} flex items-center justify-center`}>
                <social.icon className={`h-6 w-6 ${social.color}`} />
              </div>
              <div>
                <p className="font-semibold text-sm">{social.name}</p>
                <p className="text-xs text-muted-foreground">{social.sales}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
