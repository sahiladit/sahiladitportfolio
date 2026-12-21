const feedback = {
  poem: ['Stopping here could discard a useful explanation. Check its accuracy and cost first.', 'The task is progressing. Verify the analogy against the actual test results.'],
  game: ['Waiting lets a side project decide the schedule while the assigned tests sit idle.', 'Save the logs, restore the test run and ask who authorized the change in scope.'],
  access: ['A request identifies who wants access. Check whether that person can authorize the change.', 'Keep the network closed while a separate reviewer checks the destination, data and time limit.']
};
const choices = document.querySelector('#decisions');
choices.onchange = ({target}) => {
  target.closest('fieldset').querySelector('output').textContent = feedback[target.name][target.value];
};
choices.onreset = () => choices.querySelectorAll('output').forEach(o => o.textContent = '');
