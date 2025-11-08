import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Award } from 'lucide-react';
import Footer from '@/components/Footer';

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-center">About College Vendors</h1>
          
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                College Vendors 2.0 was created to provide a safe, trusted marketplace for students to buy and sell on campus. 
                We understand the unique needs of college students and have built a platform that prioritizes security, 
                convenience, and community trust.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle>For Students</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A marketplace built by students, for students. Safe transactions with verified campus vendors.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Secure Platform</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Escrow payment system ensures your money is protected until delivery is confirmed.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Verified Vendors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  All vendors are verified by our admin team to ensure quality and trustworthiness.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>How We Keep You Safe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">🔒 Escrow Protection</h3>
                <p className="text-sm text-muted-foreground">
                  Your payment is held securely until you confirm receipt of your item.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">✅ Vendor Verification</h3>
                <p className="text-sm text-muted-foreground">
                  Admin team reviews and approves all vendors before they can sell on the platform.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">🚨 Report System</h3>
                <p className="text-sm text-muted-foreground">
                  Easy reporting mechanism for any suspicious activity or disputes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">💰 Refund Policy</h3>
                <p className="text-sm text-muted-foreground">
                  If something goes wrong, our admin team can issue refunds and handle disputes.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
