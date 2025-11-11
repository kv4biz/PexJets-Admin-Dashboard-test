import { useState } from 'react';
import { useAuth } from '../../lib/auth-context';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { Plane, Eye, EyeOff, Loader2, ArrowLeft, Check } from 'lucide-react';

type ForgotPasswordStep = 1 | 2 | 3;

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotStep, setForgotStep] = useState<ForgotPasswordStep>(1);
  const [resetEmail, setResetEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const success = await login(email, password);
    
    if (success) {
      toast.success('Login successful. Redirecting to dashboard…');
    } else {
      toast.error('Invalid credentials. Please try again.');
      setIsLoading(false);
    }
  };

  const handleForgotPasswordStep1 = async () => {
    if (!resetEmail) {
      toast.error('Please enter your email address');
      return;
    }
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsProcessing(false);
    toast.success('Reset code sent to your email.');
    setForgotStep(2);
  };

  const handleForgotPasswordStep2 = async () => {
    if (!verificationCode) {
      toast.error('Please enter the verification code');
      return;
    }
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsProcessing(false);
    toast.success('Code verified successfully.');
    setForgotStep(3);
  };

  const handleForgotPasswordStep3 = async () => {
    if (!newPassword || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsProcessing(false);
    toast.success('Password updated. You can now log in.');
    setShowForgotPassword(false);
    setForgotStep(1);
    setResetEmail('');
    setVerificationCode('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const closeForgotPasswordModal = () => {
    setShowForgotPassword(false);
    setForgotStep(1);
    setResetEmail('');
    setVerificationCode('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return '';
    if (pwd.length < 8) return 'Weak - at least 8 characters required';
    if (!/[A-Z]/.test(pwd) || !/[a-z]/.test(pwd) || !/[0-9]/.test(pwd)) {
      return 'Medium - add uppercase, lowercase, and numbers';
    }
    if (!/[!@#$%^&*]/.test(pwd)) return 'Strong - consider adding special characters';
    return 'Very Strong';
  };

  const features = [
    {
      title: 'Comprehensive Fleet Management',
      description: 'Control every aspect of your aircraft inventory'
    },
    {
      title: 'Real-time Booking Management',
      description: 'Track and manage all flight bookings instantly'
    },
    {
      title: 'Client Relationship Tools',
      description: 'Build lasting relationships with your clientele'
    }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0C0C0C' }}>
                <Plane className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-[#0C0C0C]">PexJets</h1>
                <p className="text-slate-600">Admin Portal</p>
              </div>
            </div>
            <h2 className="text-[#0C0C0C] mb-2">Welcome back</h2>
            <p className="text-slate-600">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  disabled={isLoading}
                />
                <Label htmlFor="remember" className="cursor-pointer text-slate-700">
                  Remember me
                </Label>
              </div>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-slate-600 hover:text-[#0C0C0C] transition-colors"
                disabled={isLoading}
                style={{ fontWeight: 500 }}
              >
                Forgot password?
              </button>
            </div>

            <Button 
              type="submit" 
              className="w-full h-11" 
              disabled={isLoading}
              style={{ backgroundColor: '#0C0C0C' }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-center text-slate-500">Powered by <span style={{ color: '#D4AF37' }}>ElVora</span></p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-slate-600 mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-slate-700">
              <p>ava@pexjets.com / Admin@1234</p>
              <p>daniel@pexjets.com / Member@1234</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Promotional Section */}
      <div 
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{ backgroundColor: '#0C0C0C' }}
      >
        {/* Background Image with Blur and Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1661354421565-74ffd9650918?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcml2YXRlJTIwamV0JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYyODc0NzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            filter: 'blur(2px)',
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(12, 12, 12, 0.85) 0%, rgba(12, 12, 12, 0.7) 100%)'
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 text-white">
          <div className="max-w-xl">
            {/* Headline */}
            <h1 className="text-white mb-6" style={{ fontSize: '3rem', lineHeight: '1.2' }}>
              Premium Aviation
              <br />
              Management System
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-300 mb-12" style={{ fontSize: '1.125rem', lineHeight: '1.7' }}>
              Manage your luxury private jet charter platform with precision and efficiency.
            </p>

            {/* Feature Highlights */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div 
                    className="w-2 h-2 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: '#D4AF37' }}
                  />
                  <div>
                    <h3 className="text-white mb-1" style={{ fontSize: '1.125rem' }}>
                      {feature.title}
                    </h3>
                    <p className="text-slate-400" style={{ fontSize: '0.9375rem' }}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Dialog open={showForgotPassword} onOpenChange={closeForgotPasswordModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              {forgotStep === 1 && 'Enter your email to receive a reset code'}
              {forgotStep === 2 && 'Enter the verification code sent to your email'}
              {forgotStep === 3 && 'Create a new password for your account'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {forgotStep === 1 && (
              <div className="space-y-2">
                <Label htmlFor="reset-email">Email Address</Label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="your@email.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  disabled={isProcessing}
                />
              </div>
            )}

            {forgotStep === 2 && (
              <>
                <div className="flex items-center text-slate-600 mb-4">
                  <button
                    onClick={() => setForgotStep(1)}
                    className="flex items-center hover:text-slate-900"
                    disabled={isProcessing}
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back
                  </button>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="verification-code">Verification Code</Label>
                  <Input
                    id="verification-code"
                    type="text"
                    placeholder="Enter 6-digit code"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    maxLength={6}
                    disabled={isProcessing}
                  />
                </div>
              </>
            )}

            {forgotStep === 3 && (
              <>
                <div className="flex items-center text-slate-600 mb-4">
                  <button
                    onClick={() => setForgotStep(2)}
                    className="flex items-center hover:text-slate-900"
                    disabled={isProcessing}
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back
                  </button>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={isProcessing}
                  />
                  {newPassword && (
                    <p className="text-slate-600">{getPasswordStrength(newPassword)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isProcessing}
                  />
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={closeForgotPasswordModal} disabled={isProcessing}>
              Cancel
            </Button>
            <Button
              onClick={
                forgotStep === 1
                  ? handleForgotPasswordStep1
                  : forgotStep === 2
                  ? handleForgotPasswordStep2
                  : handleForgotPasswordStep3
              }
              disabled={isProcessing}
              style={{ backgroundColor: '#0C0C0C' }}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : forgotStep === 1 ? (
                'Send Reset Code'
              ) : forgotStep === 2 ? (
                'Verify Code'
              ) : (
                'Reset Password'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}