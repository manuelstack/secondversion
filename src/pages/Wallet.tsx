import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import transactionsData from '@/data/transactions.json';

const Wallet = () => {
  const { user, updateUser } = useAuth();
  const [depositAmount, setDepositAmount] = useState('');

  const userTransactions = transactionsData.filter(t => t.userId === user?.id);

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const newBalance = (user?.wallet || 0) + amount;
    updateUser({ wallet: newBalance });
    toast.success(`$${amount.toFixed(2)} added to your wallet`);
    setDepositAmount('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'default';
      case 'escrow': return 'secondary';
      case 'pending': return 'outline';
      case 'refunded': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">My Wallet</h1>

        {/* Balance Card */}
        <Card className="mb-8 gradient-hero text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <WalletIcon className="h-6 w-6" />
              Current Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">${user?.wallet.toFixed(2) || '0.00'}</p>
          </CardContent>
        </Card>

        {/* Deposit Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add Funds</CardTitle>
            <CardDescription>Deposit money into your wallet</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Input
              type="number"
              placeholder="Enter amount"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleDeposit} variant="hero">
              <Plus className="h-4 w-4 mr-2" />
              Deposit
            </Button>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>View all your transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {userTransactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No transactions yet</p>
            ) : (
              <div className="space-y-4">
                {userTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'deposit' ? 'bg-success/10' : 'bg-primary/10'
                      }`}>
                        {transaction.type === 'deposit' ? (
                          <ArrowDownRight className="h-5 w-5 text-success" />
                        ) : (
                          <ArrowUpRight className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium capitalize">{transaction.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        transaction.type === 'deposit' ? 'text-success' : 'text-foreground'
                      }`}>
                        {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <Badge variant={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Wallet;
