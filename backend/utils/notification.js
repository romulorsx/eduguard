/**
 * Utils de notificação
 * Stub para o Firebase Cloud Messaging.
 */
function sendPushNotification(to, title, body, data = {}) {
  // Simulação de envio
  console.log('\n[NOTIFICATION STUB]');
  console.log('---------------------');
  console.log(`To: ${to}`);
  console.log(`Title: ${title}`);
  console.log(`Body: ${body}`);
  console.log('Data:', data);
  console.log('---------------------\n');
}

module.exports = {
  sendPushNotification,
};
