import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, Copy, Download, Send, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { downloadResumePdf } from '../utils/generateResumePdf';
import { ScrollStaggerText, SplitWords } from './AnimatedText';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const auraScale = useTransform(scrollYProgress, [0, 1], [0.88, 1.08]);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleDownloadResume = () => {
    downloadResumePdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handleSendMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName ? `Portfolio Inquiry from ${senderName}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(senderMessage || 'Hi Aaqil, I would love to connect.');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={{ scale: auraScale }}
        className="lime-aura-cta animate-aura-breathe pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[920px] px-5 text-center sm:px-8">
        {/* Clear User Portrait Medallion in Contact Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 14 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex justify-center"
        >
          <div className="relative inline-flex items-center gap-4 rounded-full border border-ink/10 bg-surface/92 py-2 pl-2 pr-5 shadow-soft backdrop-blur-sm">
            <img
              src={PROFILE.portraitUrl}
              alt={PROFILE.fullName}
              className="h-14 w-14 rounded-full bg-subtle object-cover object-top sm:h-16 sm:w-16"
            />
            <div className="text-left">
              <div className="text-sm font-semibold text-ink">{PROFILE.fullName}</div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-[#68C70A]" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-editorial text-ink">
          <SplitWords text="Let's Make It Happen" stagger={0.06} />
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/75 sm:text-[15px]">
          <ScrollStaggerText
            text="always open to new opportunities, collaborations, and creative challenges. Let's work together to bring your ideas to life"
            justify="center"
            offset={['start 0.95', 'end 0.88']}
          />
        </p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex justify-center"
        >
          <MagneticButton
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-7 py-3.5 text-xs font-semibold text-surface shadow-soft transition-colors hover:bg-ink"
          >
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            <span>Get in Touch</span>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-5 text-[11px] font-medium text-ink/70"
        >
          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#4EA005]" />
                <span>Copied {PROFILE.email}</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>{PROFILE.email}</span>
              </>
            )}
          </motion.button>

          <span aria-hidden="true" className="text-ink/25">
            ·
          </span>

          <motion.button
            type="button"
            onClick={handleDownloadResume}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            {downloaded ? (
              <>
                <Check className="h-3 w-3 text-[#4EA005]" />
                <span>Resume Downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-3 w-3" />
                <span>Download Resume</span>
              </>
            )}
          </motion.button>
        </motion.div>

        <AnimatePresence initial={false}>
          {composerOpen && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: 'auto',
                opacity: 1,
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
              }}
              onSubmit={handleSendMail}
              className="mx-auto mt-8 max-w-xl overflow-hidden rounded-[22px] border border-ink/10 bg-surface text-left shadow-card"
            >
              <div className="p-6 sm:p-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-serif text-lg italic text-ink">Start a Conversation</span>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    aria-label="Close inquiry form"
                    className="rounded-full p-1 text-muted hover:bg-subtle hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block text-[11px] font-medium text-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl border border-ink/12 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-muted">
                      Recipient
                    </label>
                    <div className="flex h-[42px] items-center rounded-xl border border-ink/10 bg-canvas/60 px-3.5 font-mono text-xs text-muted">
                      {PROFILE.email}
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-[11px] font-medium text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full rounded-xl border border-ink/12 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink/40 focus:outline-none"
                  />
                </div>

                <div className="mt-4 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-xs font-semibold text-surface transition-colors hover:bg-ink"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Open in Mail</span>
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
