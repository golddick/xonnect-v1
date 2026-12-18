
// components/NewsLetterSection.tsx
'use client';

import { motion } from "framer-motion";
import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useNewsletterSubscription } from "@/hook/useHook/useNewsletterSubscription";

type Props = {
  source?: string
  onSuccess?: () => void
  variant?: "default" | "article"
}

const NewsLetterSection = ({
  source = "blog_page",
  onSuccess,
  variant = "default",
}: Props) => {
  const isArticleVariant = variant === "article"
  const {
    email,
    setEmail,
    handleSubmit,
    isLoading,
    showSuccess,
    error,
    reset,
  } = useNewsletterSubscription({ source });

  // Auto-reset error after 5 seconds
  useEffect(() => {
    if (error && !isLoading) {
      const timer = setTimeout(() => {
        reset();
      }, 5000);
      return () => clearTimeout(timer);
    } 
  }, [error, isLoading, reset]);

  // Call onSuccess callback when subscription succeeds
  useEffect(() => {
    if (showSuccess && onSuccess) {
      onSuccess()
    }
  }, [showSuccess, onSuccess]);

  return (
    <section
      className={
        isArticleVariant
          ? "px-4 py-8 sm:px-8"
          : "py-20 px-6 md:px-8"
      }
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`bg-transparent backdrop-blur-sm border border-border relative overflow-hidden ${
            isArticleVariant
              ? "rounded-lg p-6 sm:p-8"
              : "rounded-2xl p-8"
          }`}
        >
          {/* Success Overlay */}
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10 backdrop-blur-sm flex flex-col items-center justify-center z-10"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <h3 className="text-2xl font-bold text-green-500 mb-2">
                Successfully Subscribed!
              </h3>
              <p className="text-green-400">
                Thank you for subscribing to our newsletter.
              </p>
            </motion.div>
          )}

          <h2
            className={
              isArticleVariant
                ? "text-2xl font-bold mb-3"
                : "text-3xl md:text-4xl font-bold mb-6"
            }
          >
            {isArticleVariant ? (
              "Stay in the loop."
            ) : (
              <>
                Stay Updated with{" "}
                <span className="bg-lightred rounded-xl p-2 text-white">Xonnect Insights</span>
              </>
            )}
          </h2>
          <p
            className={`text-muted-foreground mx-auto ${
              isArticleVariant
                ? "text-sm mb-4 max-w-xl"
                : "text-lg md:text-xl mb-8 max-w-4xl"
            }`}
          >
            {isArticleVariant
              ? "Join 1,000+ readers getting our weekly digest of tech, design, and culture."
              : "Get the latest tips, strategies, and industry insights delivered to your inbox weekly."}
          </p>
          
          <form
            onSubmit={handleSubmit}
            className={isArticleVariant ? "mx-auto max-w-[340px]" : "max-w-md mx-auto"}
          >
            <div
              className={`flex flex-col sm:flex-row mb-4 ${
                isArticleVariant ? "gap-3" : "gap-4"
              }`}
            >
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  disabled={isLoading}
                  className={`w-full bg-muted/50 border border-border text-foreground placeholder-muted-foreground focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    isArticleVariant
                      ? "focus:border-destructive rounded-md px-4 py-2"
                      : "focus:border-red-500 rounded-lg px-4 py-3"
                  }`}
                  aria-label="Email address for newsletter subscription"
                  aria-invalid={!!error}
                  aria-describedby={error ? "email-error" : undefined}
                />
                
              </div>
              
              <button
                type="submit"
                disabled={isLoading || !email.trim()}
                className={`disabled:cursor-not-allowed font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isArticleVariant
                    ? "bg-destructive hover:bg-destructive/90 disabled:bg-destructive/70 text-destructive-foreground px-4 py-2 rounded-md min-w-[88px] text-xs"
                    : "bg-red-600 hover:bg-red-700 disabled:bg-red-800 text-white px-6 py-3 rounded-lg min-w-[120px]"
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  isArticleVariant ? 'Join Now' : 'Subscribe'
                )}
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 text-red-400 text-sm mb-4"
                id="email-error"
                role="alert"
              >
                <XCircle className="w-4 h-4" />
                <span>{error}</span>
              </motion.div>
            )}

            {!isArticleVariant && (
              <p className="text-sm text-muted-foreground">
                No spam, unsubscribe at any time.
              </p>
            )}
            
            {/* Success Message (alternative to overlay) */}
            {showSuccess && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-green-400 text-sm mt-4"
              >
                Welcome aboard! Check your email for confirmation.
              </motion.p>
            )}
          </form>

          {/* Stats or additional info */}
          <div
            className={`border-t border-border ${
              isArticleVariant ? "mt-6 pt-4" : "mt-8 pt-8"
            }`}
          >
            <p className={`text-muted-foreground ${isArticleVariant ? "text-xs" : "text-sm"}`}>
              Join{" "}
              <span
                className={`font-semibold ${
                  isArticleVariant ? "text-destructive" : "text-red-400"
                }`}
              >
                1,000+
              </span>{" "}
              users already receiving our insights
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsLetterSection;