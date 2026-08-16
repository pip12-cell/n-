import React, { Component, ReactNode, ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('App Error caught:', error, errorInfo);
  }

  private handleReset = () => {
    try {
      localStorage.clear();
    } catch {
      // ignore
    }
    window.location.reload();
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6 text-center" dir="rtl">
          <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-[#2E7D32]/20">
            <div className="w-16 h-16 bg-[#2E7D32]/10 text-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              🌸
            </div>
            <h1 className="text-xl font-bold text-[#1E5128] mb-2 font-['Cairo']">
              متجر Sun Beauty
            </h1>
            <p className="text-sm text-[#556B2F] mb-6 font-['Cairo']">
              حدث خطأ غير متوقع. اضغط أدناه لإعادة التحميل.
            </p>
            <button
              onClick={this.handleReset}
              className="w-full py-3 bg-[#2E7D32] text-white rounded-xl font-bold hover:bg-[#1E5128] transition-all shadow-md active:scale-95 font-['Cairo']"
            >
              إعادة تحميل المتجر 🔄
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
